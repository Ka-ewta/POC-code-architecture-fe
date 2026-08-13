export interface VehicleMaintenanceScheduleSearchParams {
  page?: number;
  limit?: number;
  search?: string;
  is_have_maintenance_schedule?: string;
  order_by?: string;
  order_dir?: string;
}

export interface VehicleMaintenanceScheduleBrandModel {
  alert_before_days: string;
  alert_before_km: string;
  is_have_maintenance_schedule: boolean;
  ref_vehicle_brand_code: number;
  ref_vehicle_brand_name: string;
  ref_vehicle_model_code: number;
  ref_vehicle_model_name: string;
  total_vehicles: number;
}

export interface Pagination {
  limit: number;
  page: number;
  total: number;
  totalPages: number;
}

export interface VehicleMaintenanceScheduleSearchResponse {
  data: VehicleMaintenanceScheduleBrandModel[];
  pagination: Pagination;
}

export interface VehicleMaintenanceScheduleAlert {
  alert_before_days: number;
  alert_before_km: number;
  maintenance_schedule_alert_id: number;
  ref_vehicle_brand_code: number;
  ref_vehicle_brand_name: string;
  ref_vehicle_model_code: number;
  ref_vehicle_model_name: string;
}

export interface VehicleMaintenanceScheduleAlertResponse {
  vehicle_maintenance_schedule_alert: VehicleMaintenanceScheduleAlert;
}

export interface VehicleMaintenanceScheduleItem {
  maintenance_schedule_id: number;
  service_interval_km: number;
  service_interval_month: number;
  service_items: string;
  total_vehicles: number;
}

export interface VehicleMaintenanceScheduleListResponse {
  data: VehicleMaintenanceScheduleItem[];
  pagination: Pagination;
}

export interface UpdateVehicleMaintenanceScheduleAlertRequest {
  alert_before_days: number;
  alert_before_km: number;
}

export interface CreateVehicleMaintenanceScheduleRequest {
  service_interval_km: number;
  service_interval_month: number;
  service_items: string;
}

export interface UpdateVehicleMaintenanceScheduleRequest {
  maintenance_schedule_id: number;
  service_interval_km: number;
  service_interval_month: number;
  service_items: string;
}

export interface ValidateVehicleMaintenanceScheduleRequest {
  maintenance_schedule_id: number;
  service_interval_km: number;
  service_interval_month: number;
}

export interface ValidateVehicleMaintenanceScheduleResponse {
  is_exist_service_interval_km: boolean;
  is_exist_service_interval_month: boolean;
}
