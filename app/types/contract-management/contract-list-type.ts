export interface ContractManagementApiResponse {
  contract_no: string;
  bid_no: string;
  long_short_dept_name: string;
  contract_type: string;
  contract_type_name: string;
  startdate: string;
  enddate: string;
  deliver_period_no: number;
  delivery_period_all: number;
  delivery: string;
  mas_contract_uid: string;
  remaining_date: string;
  contract_status: string;
  next_deliver_period_date?: string;
}

export interface ContractListParams {
  search?: string;
  contract_owner_dept_sap?: string;
  ref_fuel_type_id?: string;
  ref_vehicle_category_code?: string;
  vendor_code?: string;
  ref_vehicle_legal_subclass_code?: string;
  startdate: string;
  enddate: string;
  contract_type?: string;
  contract_status?: string;
  list_contract?: string;
  delivery_no?: string;
  order_by?: string;
  order_dir?: string;
  page?: number;
  limit?: number;
}

export interface ContractInputParams {
  fuelType: string;
  vehicleCode: string;
  vehicleDepartment: string;
  contractStatus: string;
  contractStartDate: string;
  contractEndDate: string;
  contractType: string;
  listContract: string;
  deliveryNo: string;
  vendorCode: string;
  vehicleTypeCode: string;
  contractOwnerDeptSap: string;
}

export interface ContractInputSearchParams {
  search?: string;
  contractOwnerDeptSap?: string;
  refFuelTypeId?: string;
  refVehicleCategoryCode?: string;
  vendorCode?: string;
  vehicleTypeCode?: string;
  contractType?: string;
  startDate?: string;
  endDate?: string;
  contractStatus?: string;
  listContract?: string;
  deliveryNo?: string;
  orderBy?: string;
  orderDir?: string;
  page?: number;
  limit?: number;
}

export interface PaginationType {
  limit: number;
  page: number;
  total: number;
  totalPages: number;
}

export interface CustomData {
  label: React.ReactNode | string;
  value: string;
  desc?: string | React.ReactNode;
}

export interface ContractStatusProps {
  flag: string;
  params: ContractVehicleInputSearchParams;
  setParams: React.Dispatch<
    React.SetStateAction<ContractVehicleInputSearchParams>
  >;
}

export interface ContractModalProps {
  flag: string;
  params: ContractInputSearchParams;
  setParams: React.Dispatch<React.SetStateAction<ContractInputSearchParams>>;
}

interface VehicleInfo {
  mas_vehicle_uid: string;
  mas_contract_uid: string;
  mas_contract_vehicle_uid: string;
  mas_contract_period_uid: string;
  vehicle_license_plate: string;
  vehicle_license_plate_province_short: string;
  vehicle_brand_name: string;
  vehicle_model_name: string;
  ref_vehicle_legal_subclass_name: string;
  ref_fuel_type_name: string;
  owner_dept_long_short_name: string;
  carpool_name: string;
  contract_vehicle_no: number;
  mas_contract_vehicle_ref_vehicle_legal_subclass_name: string;
  period_no: number;
}

interface Department {
  name: string;
  group?: string;
}

interface ContractInvolved {
  no: number;
  name: string;
  deliveryNo: number;
}

export interface ContractVehicleTableData extends VehicleInfo {}

export interface ContractVehicleInputSearchParams {
  masContractUid: string;
  search?: string;
  refVehicleLegalSubclassCode?: string;
  refFuelTypeId?: string;
  vehicleOwnerDeptSap?: string;
  masContractVehicleUid?: string;
  periodNo?: string | number;
  orderBy?: string;
  orderDir?: string;
  page?: number;
  limit?: number;
}

export interface ContractVehicleListParams {
  mas_contract_uid: string;
  search?: string;
  ref_vehicle_legal_subclass_code?: string;
  ref_fuel_type_id?: string;
  vehicle_owner_dept_sap?: string;
  mas_contract_vehicle_uid?: string;
  period_no?: string | number;
  order_by?: string;
  order_dir?: string;
  page?: number;
  limit?: number;
}
