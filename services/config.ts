export type ApiTransport = 'rest' | 'graphql';

export const serviceConfig = {
  transport: 'rest' as ApiTransport,
  restBaseUrl: 'https://api.example.com',
  graphqlUrl: 'https://api.example.com/graphql',
};

export function getApiTransport(): ApiTransport {
  return serviceConfig.transport;
}

export function setApiTransport(transport: ApiTransport) {
  serviceConfig.transport = transport;
}
