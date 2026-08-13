export interface VehicleInformation {
  mas_vehicle_uid: string;
  ref_vehicle_category_code: string;
  ref_vehicle_category_name: string;
  ref_vehicle_subcategory_code: string;
  ref_vehicle_subcategory_name: string;
  ref_vehicle_type_code: string;
  ref_vehicle_type_name: string;
  ref_vehicle_subtype_code: number;
  ref_vehicle_subtype_name: string;
  ref_pea_official_vehicle_type_code: number;
  ref_pea_official_vehicle_type_name: string;
  vehicle_gear: string;
  vehicle_gear_name: string;
  remark: string;
}

export interface VehicleGeneralInfoResponse {
  vehicle_information: VehicleInformation;
}

export interface VehicleDetail {
  mas_vehicle_uid: string;
  vehicle_license_plate: string;
  vehicle_license_plate_province_short: string;
  vehicle_license_plate_province_full: string;
  ref_vehicle_status_code: string;
  ref_vehicle_status_name: string;
  ref_vehicle_status_short_name: string;
  vehicle_user_emp_id: string;
  vehicle_user_emp_name: string;
  vehicle_pea_id: string;
  is_active: string;
  vehicle_mileage: number;
  fuel_percent: number;
  ref_cleanliness_code: number;
  ref_cleanliness_name: string;
  parking_place: string;
  is_ev: boolean;
  ref_vehicle_category_code: string;
  ref_vehicle_category_name: string;
  vehicle_user_emp_dept_short: string;
  vehicle_user_emp_posi_text_short: string;
  ref_vehicle_brand_code: string;
  ref_vehicle_model_code: string;
}

export interface VehicleDetailResponse {
  vehicle_detail: VehicleDetail;
}

export interface VehicleDepartment {
  mas_vehicle_department_uid: string;
  mas_vehicle_uid: string;
  vehicle_owner_dept_sap: string;
  vehicle_owner_dept_sap_long_short_name: string;
  vehicle_pea_id: string;
  vehicle_user_emp_id: string;
  vehicle_user_emp_name: string;
  vehicle_cost_center: string;
  cost_center_name: string;
  business_area: string;
  vehicle_asset_no: string;
  vehicle_get_date: string;
  asset_category_class: string;
  asset_category_desc: string;
  asset_subcategory_class: string;
  asset_subcategory_desc: string;
  is_in_carpool: string;
  ref_other_use_code: number;
  ref_other_use_desc: string;
  vehicle_user_emp_posi_text_short: string;
  carpool_name: string;
}

export interface VehicleDepartmentResponse {
  vehicle_department: VehicleDepartment;
}

export interface VehicleFinanceAndContract {
  contract_no: string;
  mas_vehicle_uid: string;
  mas_contract_uid: string;
  mas_contract_vehicle_uid: string;
  mas_contract_period_uid: string;
  mas_contract_vehicle_no: number;
  ref_vehicle_legal_subclass_code: number;
  ref_vehicle_legal_subclass_name: string;
  period_no: number;
  period_date: string | null;
  vehicle_price: number;
  is_tax_credit: string;
}

export interface VehicleFinanceAndContractResponse {
  vehicle_finance_and_contract: VehicleFinanceAndContract;
}

export interface TransferVehicleDepartmentRequest {
  mas_vehicle_department_uid: string;
  vehicle_owner_dept_sap: string;
  vehicle_pea_id: string;
  vehicle_user_emp_id: string;
  vehicle_user_emp_name: string;
}

export interface VehicleImageResponse {
  mas_vehicle_img_uid: string;
  mas_vehicle_uid: string;
  ref_vehicle_img_side_code: number;
  vehicle_img_file: string;
}

export interface VehicleDocumentResponse {
  mas_vehicle_document_uid: string;
  mas_vehicle_uid: string;
  file_name: string;
  file_extension: string;
  file_size: number;
  file_path: string;
  created_at: string;
  created_by: string;
  updated_at: string;
  updated_by: string;
}

export interface UpdateVehicleInformationRequest {
  ref_pea_official_vehicle_type_code: number;
  ref_vehicle_category_code: string;
  ref_vehicle_subcategory_code: string;
  ref_vehicle_subtype_code: number;
  ref_vehicle_type_code: number;
  remark: string;
  vehicle_gear: string;
}

export interface UpdateVehicleFinanceAndContractRequest {
  is_tax_credit: string;
  mas_contract_period_uid: string;
  mas_contract_uid: string;
  mas_contract_vehicle_uid: string;
  vehicle_price: number;
}

export interface UpdateVehicleDepartmentRequest {
  mas_vehicle_department_uid: string;
  ref_other_use_code: number;
  vehicle_asset_no: string;
  vehicle_cost_center: string;
  vehicle_get_date: string;
  vehicle_user_emp_id: string;
  vehicle_user_emp_name: string;
}

export interface VehicleEV {
  mas_vehicle_ev_uid: string;
  mas_vehicle_uid: string;
  battery_type: string;
  capacity: number | undefined;
  max_mile: number | undefined;
  vehicle_vid: string;
  wall_box_card_no: string;
  pea_volta_v_code?: string;
  pea_volta_card_no?: string;
}

export interface VehicleEVResponse {
  vehicle_ev: VehicleEV;
}

export interface UpdateVehicleEVRequest {
  battery_type: string;
  capacity: number;
  mas_vehicle_ev_uid: string;
  max_mile: number;
  vehicle_vid: string;
  wall_box_card_no: string;
  pea_volta_v_code?: string;
  pea_volta_card_no?: string;
}

export interface UpdateVehicleBookingRegisteredRequest {
  model_year: number | undefined;
  ref_fuel_type_id: number | undefined;
  ref_vehicle_legal_class_code: number | undefined;
  ref_vehicle_legal_subclass_code: number | undefined;
  seat: number | undefined;
  vehicle_brand_name: string;
  vehicle_cc_size: string | number | undefined;
  vehicle_color: string;
  vehicle_engine_no: string;
  vehicle_engine_position: string;
  vehicle_horsepower: string | number | undefined;
  vehicle_model_name: string;
  vehicle_piston_size: string | number | undefined;
  vehicle_registration_date: string;
  vehicle_shaft_amount: string | number | undefined;
  vehicle_tire_amount: string | number | undefined;
  vehicle_vin: string;
  vehicle_vin_position: string;
  vehicle_weight: string | number | undefined;
  vehicle_weight_limit: string | number | undefined;
  vehicle_wheel_amount: string | number | undefined;
}

export interface VehicleBookingRegisteredResponse {
  ref_vehicle_legal_class_code: number;
  ref_vehicle_legal_class_name: string;
  ref_vehicle_legal_class_type: string | null;
  ref_vehicle_legal_subclass_code: number;
  ref_vehicle_legal_subclass_name: string;
  vehicle_registration_date: string;
  vehicle_brand_name: string;
  vehicle_model_name: string;
  model_year: number;
  vehicle_color: string;
  vehicle_vin: string;
  vehicle_vin_position: string;
  vehicle_engine_no: string;
  vehicle_engine_position: string;
  ref_fuel_type_id: number;
  ref_fuel_group: string | null;
  ref_fuel_type_name_th: string;
  ref_fuel_type_name_eng: string;
  vehicle_piston_size: number | null;
  vehicle_cc_size: number | null;
  vehicle_horsepower: number;
  vehicle_shaft_amount: number;
  vehicle_wheel_amount: number;
  vehicle_tire_amount: number;
  vehicle_weight: number;
  vehicle_weight_limit: number;
  seat: number;
}

export interface OilStation {
  ref_oil_station_brand_id: number;
  ref_oil_station_brand_name_th: string;
  ref_oil_station_brand_name_en: string;
  ref_oil_station_brand_name_full: string;
  ref_oil_station_brand_img: string;
}

export interface VehicleFleetCardResponse {
  mas_fleet_card_no_uid: string;
  bank_code: string;
  bank_name: string;
  bank_img: string;
  bank_abb: string;
  fleet_card_no: string;
  credit_limit_amount: number;
  fleet_card_start_date: string;
  fleet_card_start_day: number;
  fleet_card_start_month: number;
  fleet_card_start_year: number;
  fleet_card_end_date: string;
  fleet_card_end_day: number;
  fleet_card_end_month: number;
  fleet_card_end_year: number;
  vehicle_license_plate: string;
  vehicle_brand_name: string;
  fleet_card_status: string;
  oil_stations: OilStation[];
}

export interface VehicleTripDetailList {
  trn_trip_detail_uid: string;
  trip_start_datetime: string;
  trip_end_datetime: string;
  trip_departure_place: string;
  trip_destination_place: string;
  trip_start_miles: number;
  trip_end_miles: number;
  trip_detail: string;
  request_no: string;
}

export interface VehicleTripSearchParams {
  mas_vehicle_uid?: string;
  search?: string;
  start_date?: string;
  end_date?: string;
  order_by?: string;
  order_dir?: string;
  page: number;
  limit: number;
}

export interface VehicleFuelSearchParams extends VehicleTripSearchParams {}

export type RecordTripRequest = {
  mas_vehicle_department_uid: string;
  trip_departure_place: string;
  trip_destination_place: string;
  trip_detail: string;
  trip_end_datetime: string;
  trip_end_miles: number;
  trip_start_datetime: string;
  trip_start_miles: number;
};

export interface FuelDataResponse {
  trn_add_fuel_uid: string;
  tax_invoice_date: string;
  tax_invoice_no: string;
  ref_oil_station_brand_id: number;
  ref_oil_station_brand_img: string;
  ref_oil_station_brand_name_th: string;
  ref_oil_station_brand_name_eng: string;
  ref_fuel_type_id: number;
  ref_fuel_type_name_th: string;
  mile: number;
  price_per_liter: number;
  sum_liter: number;
  vat: number;
  sum_price: number;
  ref_payment_type_code: string;
  ref_payment_type_name: string;
  request_no: string;
  receipt_img: string;
}

export interface EVDataResponse {
  trn_add_electric_uid: string;
  add_electric_date_time: string;
  ref_fuel_ev_brand_id: number;
  ref_fuel_ev_station_brand_img: string;
  ref_fuel_ev_station_brand_name: string;
  mile: number;
  start_soc: number;
  end_soc: number;
  sum_unit: number;
  before_vat_price: number;
  vat: number;
  sum_price: number;
  request_no: string;
}

export interface EVSearchParamsRequest extends VehicleTripSearchParams {}
export interface CreateEVRequest {
  add_electric_date_time: string;
  before_vat_price: number | null;
  end_soc: number;
  mas_vehicle_department_uid: string;
  mile: number;
  ref_fuel_ev_brand_id: number;
  start_soc: number;
  sum_price: number | null;
  sum_unit: number | null;
  vat: number | null;
}

export interface UpdateEVRequest extends CreateEVRequest {}
export interface CreateAddFuelRequest {
  before_vat_price: number;
  mas_vehicle_department_uid: string;
  mile: number;
  price_per_liter: number;
  receipt_img: string;
  ref_fuel_type_id: number;
  ref_oil_station_brand_id: number;
  ref_payment_type_code: string;
  sum_liter: number;
  sum_price: number;
  tax_invoice_date: string;
  tax_invoice_no: string;
  vat: number;
}

export interface UpdateAddFuelRequest extends CreateAddFuelRequest {
  // Same structure as CreateAddFuelRequest for the PUT endpoint
}
