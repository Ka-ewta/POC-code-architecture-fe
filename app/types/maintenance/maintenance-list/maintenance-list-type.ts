export interface MaintenanceListViewItem {
  id: string;
  maintenanceCycle: string;
  detail: string;
  maintenanceScheduleId: number;
  serviceIntervalKm: number;
  serviceIntervalMonth: number;
  totalVehicles: number;
}
