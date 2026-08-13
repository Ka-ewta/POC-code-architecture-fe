export interface VehicleBreakdown {
  trn_breakdown_report_uid: string;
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
  user_type: string;
  contact_person_position: string;
  contact_dept_sap_short: string;
  full_name: string;
  driver_nick_name: string | null;
  repair_status: string;
  repair_number: string;
  breakdown_status: string;
  carpool_name: string;
  replacement_status: string;
  replacement_number: string;
}

export interface BreakdownActionHistory {
  action_date_time: string;
  action_by_name: string;
  action_by_position: string;
  action_from_to: string;
  action_status: string;
  remark: string;
}
