export interface VehicleImageRefSide {
  ref_vehicle_img_side_code: number;
  vehicle_img_file: string;
}

export interface VehicleRegistrationData {
  ref_province_id: { label: string; value: string };
  vehicle_engine_no: string;
  vehicle_license_plate: string;
  vehicle_owner_dept_sap: { label: string; value: string };
  vehicle_pea_id: string;
  vehicle_registration_date: string;
  vehicle_get_date: string;
  raw_vehicle_registration_date?:string;
  raw_vehicle_get_date?:string;
  vehicle_vin: string;
  vid?: string;
  vehicle_document?: VehicleDocumentProps;
}

export interface VehicleRegistrationRequest {
  ref_province_id: number;
  vehicle_engine_no: string;
  vehicle_license_plate: string;
  vehicle_owner_dept_sap: string;
  vehicle_pea_id: string;
  vehicle_registration_date: Date;
  vehicle_get_date: Date;
  vehicle_vin: string;
  vid?: string;
}

export interface VehicleDocumentProps {
  file_extension: string;
  file_name: string;
  file_path: string;
  file_size: number;
}

export interface VehicleRequest {
  battery_type: string;
  capacity: number |string;
  is_tax_credit: string;
  mas_contract_period_uid: string;
  mas_contract_uid: string;
  max_mile: number|string;
  model_year: number | string;
  ref_fuel_type_id: string;
  ref_pea_official_vehicle_type_code: string;
  ref_vehicle_category_code: string;
  ref_vehicle_contract: string;
  ref_vehicle_legal_class_code: string;
  ref_vehicle_legal_subclass_code: string;
  ref_vehicle_subcategory_code: string;
  ref_vehicle_subtype_code: string;
  ref_vehicle_type_code: string;
  seat: number | string;
  vehicle_brand_name: string;
  vehicle_cc_size?: number | string | null;
  vehicle_color: string;
  vehicle_document: VehicleDocumentProps;
  vehicle_engine_position?: string | null;
  vehicle_gear: string;
  vehicle_horsepower: number | string;
  vehicle_image: VehicleImageRefSide[];
  vehicle_model_name: string;
  vehicle_piston_size?: number | string | null;
  vehicle_registration: VehicleRegistrationRequest[];
  vehicle_shaft_amount: number | string;
  vehicle_tire_amount: number | string;
  vehicle_vin_position?: string | null;
  vehicle_weight: number;
  vehicle_weight_limit?: number | null;
  vehicle_wheel_amount: number | string;
}

export interface VehicleRequestPayload {
  vehicle: VehicleRequest[];
}

export interface VehicleLicensePlateData {}
