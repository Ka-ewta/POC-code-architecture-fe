export interface VehicleLicensePlate {
  vehicle_license_plate: string;
  mas_vehicle_uid: string;
  mas_vehicle_department_uid: string;
  mas_carpool_uid: string;
  ref_province_id?: string;
}

export interface VehicleLicensePlateProvince {
  vehicle_license_plate_province_short: string;
  vehicle_license_plate_province_full: string;
  mas_vehicle_uid: string;
  mas_vehicle_department_uid: string;
  mas_carpool_uid: string;
}

export interface BreakdownImage {
  file_extension: string;
  file_name: string;
  file_path: string;
  file_size: number;
}

export interface VehicleBreakdownCreate {
  breakdown_datetime?: string | null;
  breakdown_date: string;
  breakdown_description: string;
  breakdown_images: BreakdownImage[];
  breakdown_location: string;
  breakdown_severity: number;
  breakdown_time: string;
  contract_person_emp_id: string;
  driver_emp_id?: string | null;
  license_plate: string;
  mas_carpool_uid?: string | null;
  mas_vehicle_department_uid?: string | null;
  mas_vehicle_uid?: string | null;
  mileage_at_breakdown: number;
  province_full: string;
  remark?: string | null;
  supervisor_emp_id: string;
  trn_request_uid?: string | null;
  rental_company_notified_datetime?: string | null;
  rental_company_notified_date?: string | null;
  rental_company_notified_time?: string | null;
}
export interface TransactionRequest {
  trn_request_uid: string;
  request_no: string;
  vehicle_user_emp_id: string;
  driver_emp_id: string;
  mas_carpool_uid: string;
  mas_vehicle_uid: string;
  mas_vehicle_department_uid: string;
}

export interface SupervisorList {
  emp_id: string;
  full_name: string;
  dept_sap: string;
  dept_sap_short: string;
  dept_sap_full: string;
  posi_text: string;
  tel_mobile: string;
  tel_internal: string;
  bureau_dept_sap: string;
  business_area: string;
  image_url: string;
  level_code: string;
  is_employee: boolean;
}

export interface VehicleBreakdownSearchParams {
  dept_sap?: string;
  search?: string;
  breakdown_date_time_start?: string;
  breakdown_date_time_end?: string;
  breakdown_status?: string;
  order_by?: string;
  order_dir?: string;
  page?: number;
  limit?: number;
}

export interface VehicleBreakdownItem {
  breakdown_id: number;
  breakdown_number: string;
  vehicle_license_plate: string;
  vehicle_license_plate_province_short: string;
  vehicle_brand_name: string;
  vehicle_model_name: string;
  mas_vehicle_uid: string;
  mas_vehicle_department_uid: string;
  dept_long_short: string;
  breakdown_date_time: string;
  breakdown_date: string;
  breakdown_time: string;
  contact_person_id: string;
  contact_person_position: string;
  full_name: string;
  driver_nick_name: string | null;
  repair_status: string;
  repair_number: string;
  breakdown_status: string;
}

export interface VehicleBreakdownSearchResponse {
  items: VehicleBreakdownItem[];
}
