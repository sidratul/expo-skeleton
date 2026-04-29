import { createScheduleWithRest, getSchedulesWithRest } from './schedule.rest';
import type { CreateScheduleInput, ScheduleItem } from './schedule.types';

async function getSchedules(): Promise<ScheduleItem[]> {
  return getSchedulesWithRest();
}

async function createSchedule(input: CreateScheduleInput): Promise<ScheduleItem> {
  return createScheduleWithRest(input);
}

export const scheduleService = {
  getSchedules,
  createSchedule,
};
