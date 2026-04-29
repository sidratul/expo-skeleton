import type { ReportMetric } from './reports.types';

const metrics: ReportMetric[] = [
  { id: 'attendance', label: 'Absensi Hari Ini', value: '28 Anak' },
  { id: 'sitters', label: 'Sitter Aktif', value: '6 Orang' },
  { id: 'notes', label: 'Catatan Khusus', value: '4 Item' },
];

export function listReportMetricsMock() {
  return [...metrics];
}
