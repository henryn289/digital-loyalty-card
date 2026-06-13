import db from './connection'
import { Customer } from '../../models/customer'

const selectArray = [
  'id',
  'name',
  'phone',
  'email',
  'total_stamps as totalStamps',
]

// Read - One
export async function getCustomerByPhone(
  phone: string,
): Promise<Customer | undefined> {
  const normalisedPhone = phone.replace(/\D/g, '').replace(/^64/, '0') // Strip all non-digital characters
  const currentCustomer = await db('customers')
    .where('phone', 'like', `%${normalisedPhone}%`) // Allows for partial search
    .select(selectArray)
    .first()
  return currentCustomer
}
