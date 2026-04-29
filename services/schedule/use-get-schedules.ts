import { useQuery } from '@apollo/client/react';
import useSWR from 'swr';

import { getApiTransport } from '@/services/config';
import { scheduleService } from './schedule.service';
import { GET_SCHEDULES_QUERY } from './schedule.graphql';
import type { ScheduleItem } from './schedule.types';

export function useGetSchedules() {
  const transport = getApiTransport();
  const restQuery = useSWR(transport === 'rest' ? ['schedules'] : null, () => scheduleService.getSchedules());
  const graphqlQuery = useQuery<{ schedules: ScheduleItem[] }>(GET_SCHEDULES_QUERY, {
    skip: transport !== 'graphql',
  });

  return {
    data: transport === 'graphql' ? (graphqlQuery.data?.schedules ?? []) : (restQuery.data ?? []),
    loading: transport === 'graphql' ? graphqlQuery.loading : !restQuery.data && !restQuery.error,
    error:
      transport === 'graphql'
        ? (graphqlQuery.error?.message ?? null)
        : (restQuery.error instanceof Error ? restQuery.error.message : null),
    refetch: transport === 'graphql' ? graphqlQuery.refetch : restQuery.mutate,
  };
}
