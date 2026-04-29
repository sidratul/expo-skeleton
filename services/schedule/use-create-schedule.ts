import { useMutation } from '@apollo/client/react';
import useSWRMutation from 'swr/mutation';

import { getApiTransport } from '@/services/config';
import { CREATE_SCHEDULE_MUTATION } from './schedule.graphql';
import { scheduleService } from './schedule.service';
import type { CreateScheduleInput, ScheduleItem } from './schedule.types';

export function useCreateSchedule() {
  const transport = getApiTransport();
  const restMutation = useSWRMutation(['create-schedule'], async (_, { arg }: { arg: CreateScheduleInput }) =>
    scheduleService.createSchedule(arg),
  );
  const [runGraphqlMutation, graphqlMutation] = useMutation<{ createSchedule: ScheduleItem }, { input: CreateScheduleInput }>(
    CREATE_SCHEDULE_MUTATION,
  );

  async function mutate(input: CreateScheduleInput): Promise<ScheduleItem | null> {
    if (transport === 'graphql') {
      const result = await runGraphqlMutation({
        variables: {
          input,
        },
      });
      return result.data?.createSchedule ?? null;
    }

    return (await restMutation.trigger(input)) ?? null;
  }

  return {
    createSchedule: mutate,
    loading: transport === 'graphql' ? graphqlMutation.loading : restMutation.isMutating,
    error:
      transport === 'graphql'
        ? (graphqlMutation.error?.message ?? null)
        : (restMutation.error instanceof Error ? restMutation.error.message : null),
  };
}
