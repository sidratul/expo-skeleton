import type { ScheduleItem } from './schedule.types';

let schedules: ScheduleItem[] = [
  { id: '1', time: '07:30', title: 'Check-in Tim', owner: 'Siti / Dimas' },
  { id: '2', time: '08:00', title: 'Morning Brief', owner: 'Semua sitter' },
  { id: '3', time: '10:30', title: 'Snack & Break', owner: 'Kelompok A' },
  { id: '4', time: '13:00', title: 'Nap Time Rotation', owner: 'Kelompok B' },
  { id: '5', time: '15:30', title: 'Pickup Notes', owner: 'Admin frontdesk' },
];

export function listScheduleMock() {
  return [...schedules];
}

export function createScheduleMock(item: ScheduleItem) {
  schedules = [item, ...schedules];
  return item;
}
