import { ApolloClient, ApolloLink, HttpLink, InMemoryCache } from '@apollo/client';
import { CombinedGraphQLErrors } from '@apollo/client/errors';
import { SetContextLink } from '@apollo/client/link/context';
import { ErrorLink } from '@apollo/client/link/error';
import { Observable } from 'rxjs';

import { serviceConfig } from '@/services/config';
import { getAccessToken, refreshSession } from '@/services/session';
import { handleUnauthorized } from '@/services/runtime/handlers';

const authLink = new SetContextLink(async (prevContext) => {
  const accessToken = await getAccessToken();

  return {
    headers: {
      ...(prevContext.headers ?? {}),
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
  };
});

const errorLink = new ErrorLink(({ error, operation, forward }) => {
  const hasUnauthorizedGraphqlError = CombinedGraphQLErrors.is(error)
    ? error.errors.some((item) => item.extensions?.code === 'UNAUTHENTICATED')
    : false;

  const statusCode =
    error && typeof error === 'object' && 'statusCode' in error
      ? Number((error as { statusCode?: number }).statusCode)
      : undefined;

  if (hasUnauthorizedGraphqlError || statusCode === 401) {
    const alreadyRetried = Boolean(operation.getContext().alreadyRetried);
    if (alreadyRetried) {
      handleUnauthorized();
      return;
    }

    return new Observable((observer) => {
      void refreshSession()
        .then((tokens) => {
          if (!tokens?.accessToken) {
            handleUnauthorized();
            observer.error(error);
            return;
          }

          operation.setContext({
            alreadyRetried: true,
            headers: {
              ...(operation.getContext().headers ?? {}),
              Authorization: `Bearer ${tokens.accessToken}`,
            },
          });

          const subscription = forward(operation).subscribe(observer);
          return () => subscription.unsubscribe();
        })
        .catch((refreshError) => {
          handleUnauthorized();
          observer.error(refreshError);
        });
    });
  }
});

const httpLink = new HttpLink({
  uri: serviceConfig.graphqlUrl,
});

export const apolloClient = new ApolloClient({
  link: ApolloLink.from([authLink, errorLink, httpLink]),
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: 'cache-and-network',
    },
    query: {
      fetchPolicy: 'network-only',
    },
  },
});
