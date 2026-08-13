export interface AccidentManagementItem {
  id: string;
  accidentNumber: string;
  vehicle: {
    licensePlate: string;
    brand: string;
    model: string;
    vehicleDepartment: {
      main: string;
      sub?: string;
    };
  };
  accidentDate: {
    date: string;
    time: string;
  };
  reporter: {
    name: string;
    department: string;
  };
  maintenanceDetails?: {
    status: "นัดหมายแล้ว" | "อยู่ระหว่างซ่อม" | "เสร็จสิ้น";
    maintenanceNumber: string;
  };
  replacementVehicleDetails?: {
    status: "รอเปลี่ยนรถ" | "ได้รถทดแทนแล้ว" | "คืนรถทดแทนแล้ว" | "ยกเลิก";
    replacementVehicleNumber: string;
  };
  status: "แจ้งอุบัติเหตุ" | "เสร็จสิ้น" | "ยกเลิก";
}

export interface AccidentHistoryItem {
  accident_number: string;
  action_at: string;
  action_by: string;
  action_emp_name: string;
  action_type: string;
  created_at: string;
  created_by: string;
  dept_sap_short: string;
  posi_text: string;
  remark: string;
  trn_accident_report_log_uid: string;
  trn_accident_report_uid: string;
  updated_at: string;
  updated_by: string;
}

export interface AccidentImage {
  file_extension: string;
  file_name: string;
  file_path: string;
  file_size: number;
}

export interface VehicleAccidentCreate {
  accident_datetime: string | null;
  accident_description: string;
  accident_images: AccidentImage[];
  accident_location: string;
  accident_severity: string | null;
  admin_notes: string;
  driver_id: string | null | undefined;
  mas_carpool_uid: string | null | undefined;
  mas_vehicle_department_uid: string | null | undefined;
  mas_vehicle_uid: string | null | undefined;
  reporter_id: string;
  road_condition: string;
  supervisor_id: string;
  trn_request_uid: string | null;
  vehicle_damage_description: string;
  weather_condition: string;
}

export interface VehicleAccidentFilter {
  dept_sap: string;
  accident_date_start: string;
  accident_date_end: string;
  accident_status: string;
}

export interface VehicleAccidentSearchParams extends VehicleAccidentFilter {
  search: string;
  order_by: string;
  order_dir: string;
  page: number;
  limit: number;
}

export interface VehicleAccidentItem {
  trn_accident_report_uid: string;
  accident_number: string;
  vehicle_license_plate: string;
  vehicle_license_plate_province_short: string;
  vehicle_brand_name: string;
  vehicle_model_name: string;
  mas_vehicle_uid: string;
  mas_vehicle_department_uid: string;
  dept_long_short: string;
  accident_datetime: string;
  accident_date: string;
  accident_time: string;
  reporter_id: string;
  reporter_user_type: string;
  reporter_position: string;
  reporter_dept_sap_short: string;
  reporter_full_name: string;
  reporter_nick_name: string | null;
  repair_status: string;
  repair_number: string;
  replacement_status: string;
  replacement_number: string;
  accident_status: string;
  carpool_name: string;
}

interface Pagination {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
}

export interface VehicleAccidentSearchResponse {
  items: VehicleAccidentItem[];
  pagination: Pagination;
}

export interface VehicleAccidentDetail {
  accident_number: string;
  accident_status: string;
  carpool_name: string;
  contract_no: string;
  driver_emp_dept_name_short: string;
  driver_emp_desk_phone: string;
  driver_emp_mobile_phone: string;
  driver_emp_name: string;
  driver_emp_position: string;
  driver_id: string;
  investigator_dept_sap_short: string;
  investigator_emp_id: string;
  investigator_full_name: string;
  investigator_id: string;
  investigator_posi_text: string;
  investigator_profile_url: string;
  mas_carpool_uid: string;
  mas_vehicle_department_uid: string;
  mas_vehicle_uid: string;
  mas_vendor_phone_no: string;
  number_of_passengers: string;
  owner_dept_long_short_name: string;
  ref_trip_type_code: string;
  ref_trip_type_names: string;
  request_no: string;
  reserve_end_datetime: string;
  reserve_start_datetime: string;
  supervisor_dept_sap_short: string;
  supervisor_emp_id: string;
  supervisor_full_name: string;
  supervisor_id: string;
  supervisor_posi_text: string;
  supervisor_profile_url: string;
  trn_accident_report_uid: string;
  vehicle_get_date: string;
  vehicle_img_file: string;
  vehicle_license_plate: string;
  vehicle_license_plate_province_short: string;
  vehicle_mileage: number;
  vehicle_user_dept_name_short: string;
  vehicle_user_desk_phone: string;
  vehicle_user_emp_name: string;
  vehicle_user_mobile_phone: string;
  vehicle_user_position: string;
  vendor_name: string;
  work_place: string;
  trn_request_uid: string;
  ref_vehicle_category_code?: string;
}

export interface VehicleAccidentInformation {
  trn_accident_report_uid: string;
  accident_datetime: string;
  accident_location: string;
  weather_condition: string;
  road_condition: string;
  accident_description: string;
  accident_severity: string;
  vehicle_damage_description: string;
  admin_notes: string;
}

export interface VehicleAccidentFilesProps {
  created_at: string;
  created_by: string;
  file_extension: string;
  file_name: string;
  file_path: string;
  file_size: number;
  trn_accident_report_uid: string;
  updated_at: string;
  updated_by: string;
}

export interface VehicleAccidentDocuments extends VehicleAccidentFilesProps {
  mas_accident_report_document_uid: string;
}

export interface VehicleAccidentImages extends VehicleAccidentFilesProps {
  mas_accident_report_img_uid: string;
}

export interface VehicleAccidentInformationUpdateRequest {
  accident_description: string;
  accident_location: string;
  accident_severity: string | null;
  admin_notes: string | null;
  road_condition: string;
  vehicle_damage_description: string;
  weather_condition: string;
}

export interface VehicleAccidentDamageAssessmentUpdateRequest {
  estimated_repair_cost: number | null;
  estimated_property_damage_cost: number | null;
  injured_count: number;
  fatality_count: number;
  property_damage_description: string | null;
  injuries_description: string | null;
  third_party_name: string | null;
  third_party_contact: string | null;
}

export interface VehicleAccidentDamageAssessment extends VehicleAccidentDamageAssessmentUpdateRequest {
  trn_accident_report_uid: string;
}

export interface VehicleAccidentReferenceActionUpdateRequest {
  final_cost: number;
  insurance_claim_filed: boolean;
  insurance_claim_number: string | null;
  rental_company_notified_at: string | null;
  resolution_description: string;
}

export interface VehicleAccidentReferenceAction extends VehicleAccidentReferenceActionUpdateRequest {
  trn_accident_report_uid: string;
}

export interface VehicleAccidentInvestigationUpdateRequest {
  fault_determination: string;
  investigation_completed_at: string;
  investigation_report: string;
  investigation_started_at: string;
  investigator_id: string;
  pea_fault_percentage: number;
}

export interface VehicleAccidentInvestigationResponse {
  fault_determination: string;
  investigation_completed_at: string;
  investigation_report: string;
  investigation_started_at: string;
  pea_fault_percentage: number;
  investigator_id: number | null;
  investigator_name: string | null;
  investigator_posi_text: string | null;
  investigator_dept_sap_short: string | null;
  investigation_status: string;
}

export interface VehicleAccidentInvestigation extends VehicleAccidentInvestigationResponse {
  trn_accident_report_uid: string;
}

export interface VehicleAccidentRepairRecord {
  appointment_date_time: string;
  expected_return_date_time: string;
  notes: string;
  repair_end_date_time: string;
  repair_id: string;
  repair_link: string;
  repair_number: string;
  repair_start_date_time: string;
  service_center_name: string;
  repair_status: string;
}

export interface VehicleAccidentReplacementRecord {
  notes: string;
  provided_at: string;
  replace_location: string;
  replacement_brand_name: string;
  replacement_id: string;
  replacement_license_plate: string;
  replacement_license_plate_province_short: string;
  replacement_model_name: string;
  replacement_number: string;
  replacement_status: string;
  requested_at: string;
  returned_at: string;
  trn_vehicle_replacement_uid: string;
}

export interface VehicleAccidentRepairRecordRequest {
  accident_number: string;
  appointment_date_time: string;
  mas_carpool_uid: string | null;
  mas_vehicle_department_uid: string;
  mas_vehicle_uid: string;
  notes: string;
  service_center_name: string;
}

export interface VehicleAccidentOpenRepairRecordRequest {
  accident_number: string;
  expected_return_date_time: string;
  repair_number: string;
  repair_start_date_time: string;
}

export interface VehicleAccidentCloseRepairRecordRequest {
  accident_number: string;
  documents: AccidentImage[];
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
