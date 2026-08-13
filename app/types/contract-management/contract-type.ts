export interface ContractDocumentRequest {
  file_extension: string;
  file_name: string;
  file_path: string;
  file_size: number;
  mas_contract_uid?: string;
  mas_contract_attachment_uid?: string;
}

export interface ContractTransactionPeriodRequest {
  period_no: number;
  period_vehicle_amount: number;
  period_date: string | null;
  mas_contract_period_uid?: string;
  trn_contract_uid?: string;
  is_approved?: boolean | null;
  approved_date?: string | null;
  delivery_place: string;
  is_delete: boolean;
}

export interface ContractTransaction {
  mas_contract_uid?: string;
  ref_vehicle_legal_subclass_code: string;
  mas_vendor_code: string;
  mas_vendor_name: string;
  monthly_fee_per_vehicle_exclude_vat: number;
  monthly_fee_per_vehicle_include_vat: number;
  daily_fee_per_vehicle_exclude_vat: number;
  daily_fee_per_vehicle_include_vat: number;
  is_multiple_period?: boolean;
  contract_periods?: ContractTransactionPeriodRequest[];
  total_vehicle_amount?: number;
  delivery_period?: {
    period_date: string | null;
    period_no: number;
    period_vehicle_amount: number;
    mas_contract_period_uid?: string;
    is_approved: boolean;
    delivery_place: string;
    is_delete: boolean;
  }[];
  mas_contract_vehicle_uid?: string;
  contract_vehicle_no?: number;
  ref_vehicle_legal_subclass_name: string;
  total_period?: number;
  mas_vendor_phone_no?: string;
}
export interface ContractTransactionResponse extends ContractTransaction {
  trn_contract_uid: string;
  mas_contract_uid: string;
  trans_contract_no: number;
  ref_vehicle_legal_subclass_name: string;
}

export interface ContractRequest {
  //ข้อมูลสัญญา
  mas_contract_uid?: string;
  contract_no: string;
  contract_dated: string;
  contract_type: number;
  bid_no: string;
  bid_dated: string;
  dept_sap_owner_contract: string;
  long_short_dept_name?: string;

  //เงื่อนไขระยะเวลาและมูลค่า
  startdate: string;
  enddate: string;
  period_month: number;
  vat_rate: number | undefined;
  penalty_rate: number | undefined;
  remark?: string;

  //รายการยานพาหนะในสัญญา
  contract_vehicles: ContractTransaction[];

  //เอกสารที่เกี่ยวข้อง
  contract_attachments: ContractDocumentRequest[];
}

export interface ContractInformation {
  mas_contract_uid?: string;
  contract_no: string;
  contract_dated: string;
  contract_type?: number;
  bid_no: string;
  bid_dated: string;
  dept_sap_owner_contract: string;
  long_short_dept_name?: string;
}

export interface ContractTimeAndValueDocument {
  mas_contract_uid?: string;
  period_month: number;
  vat_rate: number | undefined;
  penalty_rate: number | undefined;
  remark?: string;
  start_date: string;
  end_date: string;
}

export interface ContractVehicleCreateRequest {
  contract_periods: {
    delivery_place: string;
    period_date: string | undefined;
    period_no: number;
    period_vehicle_amount: number;
  }[];
  daily_fee_per_vehicle_exclude_vat: number;
  daily_fee_per_vehicle_include_vat: number;
  is_multiple_period?: boolean;
  mas_vendor_code: string;
  mas_vendor_name: string;
  monthly_fee_per_vehicle_exclude_vat: number;
  monthly_fee_per_vehicle_include_vat: number;
  ref_vehicle_legal_subclass_code: string;
  mas_vendor_phone_no?: string;
}
