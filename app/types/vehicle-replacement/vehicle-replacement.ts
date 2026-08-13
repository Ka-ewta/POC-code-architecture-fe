export interface VehicleReplacementList {
  replacement_number: string;
  vehicle_license_plate: string;
  vehicle_license_plate_province_short: string;
  vehicle_brand_name: string;
  vehicle_model_name: string;
  dept_name: string;
  replacement_license_plate_province_short: string;
  replacement_brand_name: string;
  replacement_model_name: string;
  replacement_license_plate: string;
  requested_at: string;
  replacement_reason: string;
  replacement_sub_reason: string;
  ref_number: string;
  replacement_status: string;
  trn_vehicle_replacement_uid: string;
}

export interface VehicleReplacementSearchParams {
  search?: string;
  vehicle_owner_dept_sap?: string;
  replacement_reason?: string[] | string;
  requested_from?: string;
  requested_to?: string;
  replacement_status?: string[] | string;
  order_by?: string;
  order_dir?: string;
  page?: number;
  limit?: number;
}

export interface CustomData {
  label: React.ReactNode | string;
  value: string;
  desc?: string | React.ReactNode;
}

export interface StatusTypeApiCustomData extends CustomData {}
export interface ReasonTypeApiCustomData extends CustomData {}

export interface ReplacementInformation {
  replacement_id: number;
  replacement_number: string;
  trn_vehicle_replacement_uid: string;
  vehicle_license_plate: string;
  dept_name: string;
  replacement_license_plate: string;
  replacement_reason: string;
  ref_number: string;
  trn_breakdown_report_uid: string;
  trn_accident_report_uid: string;
  appointment_id: string;
  replacement_status: string;
}

export interface ReplacementRequest {
  replacement_id: number;
  replacement_number: string;
  replacement_license_plate: string;
  replacement_brand_code: number;
  replacement_brand_name: string;
  replacement_model_name: string;
  replacement_model_code: number;
  replace_location: string;
  requested_at: string;
  replacement_license_plate_province_full: string;
  replacement_license_plate_province_short: string;
}

export interface ReplacementReceiveAndReturn {
  replacement_id: number;
  replacement_number: string;
  provided_at: string;
  returned_at: string;
  replacement_duration_days: number;
  notes: string;
}

export interface ReplacementVehicleLicensePlate {
  vehicle_license_plate: string;
  vehicle_license_plate_province_full: string;
  vehicle_license_plate_province_short: string;
  mas_vehicle_uid: string;
  mas_vehicle_department_uid: string;
  mas_carpool_uid: string;
  is_in_carpool: string;
  ref_vehicle_brand_code: string;
  ref_vehicle_model_code: string;
}
