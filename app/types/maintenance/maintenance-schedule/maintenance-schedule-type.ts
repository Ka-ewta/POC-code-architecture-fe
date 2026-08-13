export interface MaintenanceInputSearchParams {
  vehicle_owner_dept_sap?: string;
  appointment_start_date?: string;
  appointment_end_date?: string;
  ma_service_type?: string;
  appointment_status?: string;
}

export interface MaintenanceScheduleInputSearchParams extends MaintenanceInputSearchParams {
  searchText?: string;
  orderBy?: string;
  orderDir?: string;
  page?: number;
  limit?: number;
}

export interface MaintenanceScheduleItem {
  id: string;
  appointmentNumber: string;
  licensePlate: string;
  brand: string;
  model: string;
  vehicleDepartment: {
    main: string;
    sub?: string;
  };
  appointmentDate: {
    date: string;
    time: string;
  };
  serviceCenter: string;
  maintenanceType: {
    type: string;
    detail: string;
  };
  serviceDropOffPerson: {
    name: string;
    department: string;
  };
  maintenanceDetails?: {
    status: "นัดหมายแล้ว" | "อยู่ระหว่างซ่อม" | "เสร็จสิ้น";
    maintenanceNumber: string;
  };
  loanerVehicleDetails?: {
    status: "รอเปลี่ยนรถ" | "ได้รถทดแทนแล้ว" | "คืนรถทดแทนแล้ว" | "ยกเลิก";
    loanerVehicleNumber: string;
  };
  status: "รอดำเนินการ" | "เสร็จสิ้น" | "ยกเลิก";
}

export interface MaintenanceGeneralInfo {
  type: string;
  maintenanceCycle: string;
  mileage: number;
  estimatedMaintenanceMileage: number;
  note: string;
}

export interface MaintenanceHistoryItem {
  id: string;
  date: string;
  actionAt?: string; // Original timestamp for sorting
  operator: {
    name: string;
    position: string;
  };
  department: string;
  detail: string;
  note?: string;
}

export interface MaintenanceList {
  appointment_id: string;
  appointment_number: string;
  vehicle_license_plate: string;
  vehicle_license_plate_province_short: string;
  vehicle_brand_name: string;
  vehicle_model_name: string;
  owner_dept_long_short_name: string;
  carpool_name: string | null;
  appointment_date_time: string;
  service_center_name: string;
  ma_service_type: string;
  service_interval_km: number;
  service_interval_month: number;
  driver_assignee_name: string;
  driver_assignee_postion: string | null;
  driver_assignee_dept_short_name: string | null;
  repair_number: string;
  repair_status: string;
  replacement_number: string | null;
  replacement_status: string | null;
  appointment_status: string;
}
