export interface VehicleLicensePlate {
  vehicle_license_plate: string;
}

export interface VehicleLicensePlateResponse {
  data: VehicleLicensePlate[];
}

export interface VehicleLicensePlateProvinceSearchParams {
  vehicle_license_plate?: string;
  limit?: number;
  page?: number;
}

export interface VehicleLicensePlateProvince {
  ref_province_id: number;
  vehicle_license_plate_province_short: string;
  vehicle_license_plate_province_full: string;
  mas_vehicle_uid: string;
  mas_vehicle_department_uid: string;
  mas_carpool_uid: string | null;
  is_in_carpool: string;
  vehicle_mileage: number;
  ref_vehicle_brand_code: number;
  ref_vehicle_brand_name: string;
  ref_vehicle_model_code: number;
  ref_vehicle_model_name: string;
  mas_vendor_code: string;
  mas_vendor_name: string;
  mas_vendor_phone_no: string;
  maintenance_schedule_ids: number | null;
  alert_before_days: number | null;
  alert_before_mileage: number | null;
}

export interface VehicleLicensePlateProvinceResponse {
  data: VehicleLicensePlateProvince[];
  message: string;
}

export interface CreateVehicleMaintenanceAppointmentRequest {
  alert_before_days: number;
  alert_before_mileage: number;
  appointment_date_time: string;
  driver_assignee_dept_short_name: string;
  driver_assignee_desk_phone: string;
  driver_assignee_id: string;
  driver_assignee_mobile_phone: string;
  driver_assignee_name: string;
  driver_assignee_postion: string;
  driver_assignee_type_code: number;
  expected_mileage: number;
  ma_service_type: string;
  maintenance_schedule_id: number | null;
  mas_carpool_uid: string | null;
  mas_vehicle_department_uid: string;
  mas_vehicle_uid: string;
  notes: string;
  service_center_name: string;
}

export interface CreateVehicleMaintenanceAppointmentResponse {
  message: string;
  data?: any;
}

export interface DriverSearchParams {
  name?: string;
  page?: number;
  limit?: number;
  mas_vehicle_uid?: string;
  appointment_date_time?: string;
}

export interface Driver {
  mas_driver_uid: string;
  driver_id: string;
  driver_name: string;
  driver_nickname: string;
  driver_dept_sap_short: string;
  driver_contact_number: string;
  description: string;
}

export interface DriverSearchResponse {
  data: Driver[];
  message?: string;
}

export interface AppointmentDetail {
  appointment_id: string;
  appointment_number: string;
  appointment_status: string;
  mas_carpool_uid: string | null;
  mas_vehicle_department_uid: string;
  mas_vehicle_uid: string;
  vehicle_license_plate: string;
  vehicle_license_plate_province_short: string;
  mas_vendor_name: string;
  owner_dept_long_short_name: string;
  contract_no: string;
  vehicle_get_date: string;
  vehicle_mileage: number;
  vehicle_img_file: string;
  mas_vendor_phone_no: string;
  ref_vehicle_category_code?: string;
}

export interface AppointmentDetailResponse {
  data: AppointmentDetail;
  message: string;
}

export interface AppointmentInformation {
  appointment_id: string;
  appointment_number: string;
  expected_mileage: number;
  ma_service_type: string;
  notes: string;
  notes_text: string;
  service_interval_km: number;
  service_interval_month: number;
  vehicle_mileage: number;
}

export interface AppointmentInformationResponse {
  data: AppointmentInformation;
  message?: string;
}

export interface DriverAssignee {
  appointment_id: string;
  appointment_number: string;
  driver_assignee_dept_short_name: string;
  driver_assignee_desk_phone: string;
  driver_assignee_id: string;
  driver_assignee_img: string;
  driver_assignee_mobile_phone: string;
  driver_assignee_name: string;
  driver_assignee_postion: string;
  driver_assignee_type_code: number;
  driver_assignee_type_name: string;
  mas_vendor_name: string;
  mas_vendor_code: string;
  mas_vendor_phone_no: string;
}

export interface DriverAssigneeResponse {
  data: DriverAssignee;
  message?: string;
}

export interface RepairRecord {
  repair_id: string;
  repair_number: string;
  service_center_name: string;
  repair_start_date_time: string | null;
  repair_end_date_time: string | null;
  notes: string;
  repair_status:
    | "นัดหมายแล้ว"
    | "อยู่ระหว่างซ่อม"
    | "เสร็จสิ้น"
    | "รอเปลี่ยนรถ"
    | "ได้รถทดแทนแล้ว"
    | "คืนรถทดแทนแล้ว"
    | "ยกเลิก";
  appointment_date_time: string;
  expected_return_date_time: string | null;
}

export interface RepairRecordResponse {
  data: RepairRecord;
  message: string;
}

export interface OpenMaintenanceAppointmentRequest {
  repair_number: string;
  repair_start_date_time: string;
  expected_return_date_time: string;
}

export interface OpenMaintenanceAppointmentResponse {
  message: string;
  data?: any;
}

export interface MaintenanceAppointmentDocument {
  file_extension: string;
  file_name: string;
  file_path: string;
  file_size: number;
}

export interface CloseMaintenanceAppointmentRequest {
  repair_number: string;
  repair_description: string;
  parts_replaced: string;
  invoice_number: string;
  repair_cost: number;
  warranty_period_days: number;
  mileage_at_service: number;
  repair_end_date_time: string;
  quality_rating: number;
  next_ma_date: string;
  next_ma_mileage: number;
  documents: MaintenanceAppointmentDocument[];
  notes: string;
}

export interface CloseMaintenanceAppointmentResponse {
  message: string;
  data?: any;
}

export interface ReplacementVehicle {
  replacement_id: number;
  replacement_number: string;
  trn_vehicle_replacement_uid: string;
  replacement_status:
    | "นัดหมายแล้ว"
    | "อยู่ระหว่างซ่อม"
    | "เสร็จสิ้น"
    | "รอเปลี่ยนรถ"
    | "ได้รถทดแทนแล้ว"
    | "คืนรถทดแทนแล้ว"
    | "ยกเลิก";
  replacement_license_plate: string;
  replacement_license_plate_province_short: string;
  replacement_brand_name: string;
  replacement_model_name: string;
  replace_location: string;
  requested_at: string;
  provided_at: string;
  returned_at: string;
  notes: string;
}

export interface ReplacementVehicleResponse {
  data: ReplacementVehicle;
  message: string;
}

export interface UpdateAppointmentInformationRequest {
  ma_service_type: string;
  maintenance_schedule_id: number | null;
  expected_mileage: number;
  notes: string;
}

export interface UpdateAppointmentInformationResponse {
  message: string;
  data?: any;
}

export interface UpdateDriverAssigneeRequest {
  driver_assignee_dept_short_name: string;
  driver_assignee_desk_phone: string;
  driver_assignee_id: string;
  driver_assignee_mobile_phone: string;
  driver_assignee_name: string;
  driver_assignee_postion: string;
  driver_assignee_type_code: number;
}

export interface UpdateDriverAssigneeResponse {
  message: string;
  data?: any;
}

export interface CancelAppointmentRequest {
  note: string;
}

export interface CancelAppointmentResponse {
  message: string;
  data?: any;
}

export interface CloseAppointmentRequest {
  note?: string;
}

export interface CloseAppointmentResponse {
  message: string;
  data?: any;
}

export interface AppointmentLog {
  trn_maintenance_appointment_log_uid: string;
  appointment_id: string;
  appointment_number: string;
  action_by: string;
  action_emp_name: string;
  posi_text: string;
  dept_sap_short: string;
  action_type: string;
  remark: string;
  created_at: string;
  created_by: string;
  updated_at: string;
  updated_by: string;
  action_at: string;
}

export interface AppointmentLogsResponse {
  data: AppointmentLog[];
  message: string;
}
