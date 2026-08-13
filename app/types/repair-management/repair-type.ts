export interface RepairInputSearchParams {
  search?: string;
  vehicle_owner_dept_sap?: string;
  appointment_start_date?: string;
  appointment_end_date?: string;
  repair_type?: string;
  repair_status?: string;
  order_by?: string;
  order_dir?: "asc" | "desc";
  page?: number;
  limit?: number;
}

type vehicleInfo = {
  license_plate: string;
  province_short: string;
  brand_name: string;
  model_name: string;
};

export interface RepairApiResponse {
  accident_number: string;
  appointment_date_time: string;
  appointment_number: string;
  breakdown_number: string;
  carpool_name: string;
  owner_dept_long_short_name: string;
  repair_id: string;
  repair_number: string;
  repair_ref_number: string;
  repair_status: string;
  repair_type: string;
  service_center_name: string;
  sub_repair_type: string;
  vehicle_brand_name: string;
  vehicle_license_plate: string;
  vehicle_license_plate_province_short: string;
  vehicle_model_name: string;
  repair_end_date_time: string;
}

export interface RepairInformation {
  accident_number: string;
  appointment_id: string;
  appointment_number: string;
  breakdown_number: string;
  owner_dept_long_short_name: string;
  repair_id: string;
  repair_number: string;
  repair_ref_number: string;
  repair_status: string;
  repair_type: string;
  vehicle_license_plate: string;
  vehicle_license_plate_province_short: string;
  trn_breakdown_report_uid: string;
  trn_accident_report_uid: string;
}

export interface RepairMaintenanceAppointment {
  appointment_date_time: string | null;
  appointment_id: string;
  expected_return_date_time: string | null;
  repair_id: string;
  repair_start_date_time: string | null;
  service_center_name: string;
}

export interface RepairCreateRecord {
  appointment_date_time: string | null;
  breakdown_number: string;
  mas_carpool_uid: string | null;
  mas_vehicle_department_uid: string;
  mas_vehicle_uid: string;
  notes: string;
  service_center_name: string;
}

export interface RepairDetail {
  invoice_number?: string | null;
  mileage_at_service?: number | null;
  notes?: string | null;
  parts_replaced?: string | null;
  quality_rating?: number | null;
  repair_cost?: number | null;
  repair_description: string | null;
  repair_end_date_time: string | null;
  repair_id?: string | null;
  warranty_period_days?: number | null;
}

export interface RepairMaintenanceSchedule {
  current_ma_mlieage_cycle: number;
  current_ma_period_cycle: number;
  next_ma_date: string;
  next_ma_mileage: number;
  next_ma_mlieage_cycle: number;
  next_ma_period_cycle: number;
  repair_id: string;
}

export interface RepairDocument {
  created_at: string;
  created_by: string;
  file_extension: string;
  file_name: string;
  file_path: string;
  file_size: number;
  mas_repair_record_document_uid: string;
  repair_id: string;
  updated_at: string;
  updated_by: string;
}

export interface RepairDocumentRequest {
  file_extension: string;
  file_name: string;
  file_path: string;
  file_size: number;
  file_status?: string;
  mas_repair_record_document_uid: string;
  repair_id?: string;
}

export interface RepairMaintenanceScheduleInput {
  next_ma_date: string;
  next_ma_mileage: number;
}

export type RepairStatus = {
  scheduled: string;
  in_progress: string;
  completed: string;
  cancelled: string;
};

export enum RepairStatusEnum {
  appointment_scheduled = "นัดหมายแล้ว",
  in_progress = "อยู่ระหว่างซ่อม",
  completed = "เสร็จสิ้น",
  cancelled = "ยกเลิก",
}
