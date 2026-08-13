export interface VehicleBreakdownDetail {
  breakdown_number: string;
  breakdown_status: string;
  vehicle_license_plate: string;
  vehicle_license_plate_province_short: string;
  vendor_name: string;
  dept_sap_owner_name: string;
  contract_no: string;
  vehicle_get_date: string;
  vehicle_mileage: number;
  work_place: string;
  reserve_start_datetime: string;
  reserve_end_datetime: string;
  request_no: string;
  number_of_passengers: string;
  ref_trip_type_code: string;
  ref_trip_type_names: string;
  driver_id: string;
  driver_emp_name: string;
  driver_emp_position: string;
  driver_emp_dept_name_short: string;
  driver_emp_mobile_phone: string;
  driver_emp_desk_phone: string;
  vehicle_user_emp_name: string;
  vehicle_user_position: string;
  vehicle_user_dept_name_short: string;
  vehicle_user_mobile_phone: string;
  vehicle_user_desk_phone: string;
  supervisor_id: string;
  full_name: string;
  emp_id: string;
  posi_text: string;
  dept_sap_short: string;
  profile_url: string;
  vehicle_img_file: string;
  mas_vendor_phone_no: string;
  mas_carpool_uid: string;
  mas_vehicle_department_uid: string;
  mas_vehicle_uid: string;
  carpool_name: string;
  trn_request_uid: string;
  ref_vehicle_category_code?: string;
}

export interface BreakdownImage {
  breakdown_id: number;
  created_at: string;
  created_by: string;
  file_extension: string;
  file_name: string;
  file_path: string;
  file_size: number;
  mas_breakdown_img_uid: string;
  updated_at: string;
  updated_by: string;
}

export interface UpdateBreakdownImageItem {
  file_extension: string;
  file_name: string;
  file_path: string;
  file_size: number;
}

export interface UpdateBreakdownImagesRequest {
  breakdown_images: UpdateBreakdownImageItem[];
}

export interface VehicleBreakdownInformation {
  admin_notes: string;
  breakdown_date: string;
  breakdown_datetime: string;
  breakdown_description: string;
  breakdown_location: string;
  breakdown_severity: string;
  breakdown_time: string;
  mileage_at_breakdown: number;
  rental_company_notified_at: string;
}

export interface UpdateVehicleBreakdownInformationRequest {
  admin_notes: string;
  breakdown_description: string;
  breakdown_location: string;
  breakdown_severity: number;
  mileage_at_breakdown: number;
  rental_company_notified_datetime?: string | null;
  rental_company_notified_date?: string | null;
  rental_company_notified_time?: string | null;
}

export interface VehicleBreakdownRepairRecord {
  repair_id: string;
  repair_number: string;
  service_center_name: string;
  repair_start_date_time: string;
  repair_end_date_time: null;
  record_notes: string;
  repair_status: string;
  appointment_date_time: string;
  expected_return_date_time: string;
  notes?: string;
}

export interface VehicleBreakdownReplacement {
  accident_number: string;
  breakdown_number: string;
  created_at: string;
  created_by: string;
  is_deleted: boolean;
  mas_carpool_uid: string;
  mas_vehicle_department_uid: string;
  mas_vehicle_uid: string;
  notes: string;
  provided_at: string;
  repair_number: string;
  replace_location: string;
  replacement_brand_name: string;
  replacement_duration_days: number;
  replacement_id: number;
  replacement_license_plate: string;
  replacement_license_plate_province_full: string;
  replacement_license_plate_province_short: string;
  replacement_model_name: string;
  replacement_number: string;
  replacement_reason: string;
  replacement_status: string;
  requested_at: string;
  returned_at: string;
  trn_request_uid: string;
  trn_vehicle_replacement_uid: string;
  updated_at: string;
  updated_by: string;
}

export interface OpenBreakdownRepairRequest {
  breakdown_number: string;
  expected_return_date_time: string | null;
  repair_number: string;
  repair_start_date_time: string | null;
}

export interface VehicleBreakdownPenalty {
  breakdown_number: string;
  contract_no: string;
  contract_vehicle_no: string;
  daily_fee_per_vehicle_include_vat: number;
  monthly_fee_per_vehicle_include_vat: number;
  period_month: string;
  total_period: number;
  delay_days_for_penalty: number;
  is_penalty_applied: boolean;
  penalty_amount: number;
  penalty_rate: number;
  ref_vehicle_legal_subclass_code: string;
  ref_vehicle_legal_subclass_name: string;
}

export interface UpdateVehicleBreakdownPenaltyRequest {
  delay_days_for_penalty: number;
  penalty_amount: number;
}

export interface RepairDocument {
  file_extension: string;
  file_name: string;
  file_path: string;
  file_size: number;
}

export interface CloseBreakdownRepairRequest {
  breakdown_number: string;
  documents: RepairDocument[];
  invoice_number: string;
  mileage_at_service: number;
  notes: string;
  parts_replaced: string;
  quality_rating: number;
  repair_cost: number;
  repair_description: string;
  repair_end_date_time: string;
  repair_number: string;
  warranty_period_days: number;
}

export interface VehicleBreakdownLog {
  action_at: string;
  action_by: string;
  action_emp_name: string;
  action_type: string;
  breakdown_id: number;
  breakdown_number: string;
  created_at: string;
  created_by: string;
  dept_sap_short: string;
  posi_text: string;
  remark: string;
  trn_breakdown_report_log_uid: string;
  updated_at: string;
  updated_by: string;
}
