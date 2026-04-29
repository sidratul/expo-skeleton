export type ScheduleItem = {
  id: string;
  time: string;
  title: string;
  owner: string;
};

export type CreateScheduleInput = {
  time: string;
  title: string;
  owner: string;
};
