import { createScheduleMock, listScheduleMock } from './schedule.mock';
import type { CreateScheduleInput, ScheduleItem } from './schedule.types';

export async function getSchedulesWithRest(): Promise<ScheduleItem[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return listScheduleMock();
}

export async function createScheduleWithRest(input: CreateScheduleInput): Promise<ScheduleItem> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return createScheduleMock({
    id: Date.now().toString(),
    ...input,
  });
}
