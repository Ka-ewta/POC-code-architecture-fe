export interface ReplacementVehicleListItem {
  id: string
  requestNumber: string
  mainVehicle: {
    licensePlate: string
    brand: string
    model: string
    vehicleDepartment: {
      main: string
      sub?: string
    }
  }
  replacementVehicle: {
    licensePlate: string
    brand: string
    model: string
  }
  requestDate: {
    date: string
    time: string
  }
  reason: string
  refNumber: string
  status: 'รอเปลี่ยนรถ' | 'ได้รถทดแทนแล้ว' | 'คืนรถทดแทนแล้ว' | 'ยกเลิก'
}

export interface ReplacementVehicleListInputSearchParams {
  search?: string
  orderBy?: string
  orderDir?: string
  page?: number
  limit?: number
}
