export interface VehicleReplacementRequestPayload {
  accident_number: string | null;
  breakdown_number: string | null;
  mas_carpool_uid?: string | null;
  mas_vehicle_department_uid: string | undefined;
  mas_vehicle_uid: string | undefined;
  notes?: string | null;
  license_plate_province_full: string;
  license_plate_province_short: string;
  ref_vehicle_brand_code: number;
  ref_vehicle_model_code: number;
  repair_number: string | undefined;
  replace_location: string;
  replacement_license_plate: string;
  replacement_reason_id: number; //
  requested_at: string | null;
  trn_request_uid?: string | null; //
}

export interface RequestLoanerVehicleReplacement {
  replacement_license_plate: string;
  license_plate_province_full: string;
  license_plate_province_short: string;
  ref_vehicle_brand_code: number;
  ref_vehicle_model_code: number;
  requested_at: string | null;
  replace_location: string;
  notes?: string;
}

export enum VEHICLE_REPLACEMENT_REASON {
  BREAKDOWN = 1,
  ACCIDENT = 2,
  MAINTENANCE = 3,
}

export interface ReplacementReturnVehicle {
  replacement_duration_days: number;
  returned_at: string | null;
}

export interface ReplacementRequestUpdate {
  license_plate_province_full: string;
  license_plate_province_short: string;
  replace_location: string;
  replacement_brand_code: number;
  replacement_license_plate: string;
  replacement_model_code: number;
  requested_at: string;
}

export interface ReplacementReceiveAndReturnUpdate {
  notes?: string | null;
  provided_at?: string | null;
  replacement_duration_days?: number | null;
  returned_at?: string | null;
}
