export interface CustomerData {
  name: string
  phone: string
  email?: string
}

export interface Customer extends CustomerData {
  id: number
  total_stamps: number
}
