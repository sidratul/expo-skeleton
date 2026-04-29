import { getReportsWithRest } from './reports.rest';
import type { ReportMetric } from './reports.types';

async function getReports(): Promise<ReportMetric[]> {
  return getReportsWithRest();
}

export const reportsService = {
  getReports,
};
