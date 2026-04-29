import { gql } from '@apollo/client';

export const GET_REPORTS_QUERY = gql`
  query GetReports {
    reports {
      id
      label
      value
    }
  }
`;
