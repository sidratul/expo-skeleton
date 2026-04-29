import { listReportMetricsMock } from './reports.mock';
import type { ReportMetric } from './reports.types';

export async function getReportsWithRest(): Promise<ReportMetric[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return listReportMetricsMock();
}
