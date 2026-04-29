import { gql } from '@apollo/client';

export const GET_SCHEDULES_QUERY = gql`
  query GetSchedules {
    schedules {
      id
      time
      title
      owner
    }
  }
`;

export const CREATE_SCHEDULE_MUTATION = gql`
  mutation CreateSchedule($input: CreateScheduleInput!) {
    createSchedule(input: $input) {
      id
      time
      title
      owner
    }
  }
`;
