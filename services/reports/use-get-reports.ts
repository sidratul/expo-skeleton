import { useQuery } from '@apollo/client/react';
import useSWR from 'swr';

import { getApiTransport } from '@/services/config';
import { reportsService } from './reports.service';
import { GET_REPORTS_QUERY } from './reports.graphql';
import type { ReportMetric } from './reports.types';

export function useGetReports() {
  const transport = getApiTransport();
  const restQuery = useSWR(transport === 'rest' ? ['reports'] : null, () => reportsService.getReports());
  const graphqlQuery = useQuery<{ reports: ReportMetric[] }>(GET_REPORTS_QUERY, {
    skip: transport !== 'graphql',
  });

  return {
    data: transport === 'graphql' ? (graphqlQuery.data?.reports ?? []) : (restQuery.data ?? []),
    loading: transport === 'graphql' ? graphqlQuery.loading : !restQuery.data && !restQuery.error,
    error:
      transport === 'graphql'
        ? (graphqlQuery.error?.message ?? null)
        : (restQuery.error instanceof Error ? restQuery.error.message : null),
    refetch: transport === 'graphql' ? graphqlQuery.refetch : restQuery.mutate,
  };
}
