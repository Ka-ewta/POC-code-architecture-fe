export interface MaintenanceSummaryType {
  id: string;
  licensePlate: string;
  brand: string;
  model: string;
  vehicleType: string;
  fuelType: string;
  vehicleDepartment: {
    main: string;
    sub?: string;
  };
  mileage: number;
  lifespan: number;
  maintenanceDue: {
    distance: number;
    dayRemaining: number;
  };
  upComingMaintenance?: {
    date: string;
    maintenanceCycle: {
      distance: number;
      month: number;
    };
  };
  onGoingMaintenance: number;
  loanerVehicle?: {
    licensePlate: string;
    status: "กำลังใช้งาน" | "รอรับ";
  };
  status: "ปกติ" | "บำรุงรักษา" | "สิ้นสุดสัญญา" | "ส่งซ่อม";
}

export interface AppointmentSearchSummaryResponse {
  mas_vehicle_uid: string;
  mas_vehicle_department_uid: string;
  vehicle_license_plate: string;
  vehicle_license_plate_province_short: string;
  vehicle_license_plate_province_full: string;
  vehicle_brand_name: string;
  vehicle_model_name: string;
  ref_vehicle_brand_code: number;
  ref_vehicle_model_code: number;
  ref_vehicle_legal_subclass_code: string;
  ref_vehicle_legal_subclass_name: string;
  vehicle_owner_dept_short: string;
  vehicle_carpool_name: string;
  vehicle_mileage: number;
  vehicle_get_date: string;
  age: string;
  ref_vehicle_status_code: number;
  ref_vehicle_status_short_name: string;
  ref_fuel_type_id: number;
  ref_fuel_type_name_th: string;
  ref_fuel_group: string;
  appointment_date_time: string | null;
  appointment_sub_text: string | null;
  current_ma_mlieage_cycle: string | null;
  current_ma_period_cycle: string | null;
  next_service_interval_km: string | null;
  next_service_interval_month: string | null;
  maintenance_service_left_mile: string | null;
  maintenance_service_left_day: string | null;
  maintenance_service_left_sub_text: string | null;
  repair_record_count: number;
  replacement_license_plate: string | null;
  replacement_license_plate_province_short: string | null;
  replacement_license_plate_province_full: string | null;
  replacement_sub_text: string | null;
}

export interface AppointmentSummaryResponse {
  vehicles: AppointmentSearchSummaryResponse[];
  pagination: {
    limit: number;
    page: number;
    total: number;
    totalPages: number;
  };
}

export interface AppointmentSummarySearchParams {
  search: string;
  vehicle_owner_dept_sap: string;
  ref_vehicle_legal_subclass_code: string;
  ref_vehicle_status_code: string;
  ref_fuel_type_id: string;
  ma_statuses: string;
  repair_statuses: string;
  replacement_statuses: string;
  is_tax_credit: string;
  order_by: string;
  order_dir: string;
  page: number;
  limit: number;
}

export interface MaintenanceSummaryInputParams {
  vehicle_owner_dept_sap: string;
  ref_vehicle_legal_subclass_code: string;
  ref_vehicle_status_code: string;
  ref_fuel_type_id: string;
  ma_statuses: string;
  repair_statuses: string;
  replacement_statuses: string;
  is_tax_credit: string;
}

export interface MaintenanceSummaryTypeInputSearchParams
  extends MaintenanceSummaryInputParams {
  search?: string;
  order_by: string;
  order_dir: string;
  page?: number;
  limit?: number;
}
