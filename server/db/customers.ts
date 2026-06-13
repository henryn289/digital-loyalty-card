import db from './connection'
import { Customer, CustomerData } from '../../models/customer'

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
  // Strip non-digits, then convert leading 64 → 0
  const normalisedPhone = phone.replace(/\D/g, '').replace(/^64/, '0')
  const currentCustomer = await db('customers')
    // Allows for partial search
    .where('phone', 'like', `%${normalisedPhone}%`)
    .select(selectArray)
    .first()
  return currentCustomer
}

// Write / Create - Customer
export async function addCustomer(customer: CustomerData): Promise<Customer> {
  // Strip non-digits and convert leading 64 -> 0 on WRITE
  const normalisedPhone = customer.phone.replace(/\D/g, '').replace(/^64/, '0')

  const [newId] = await db('customers').insert({
    name: customer.name,
    phone: normalisedPhone,
    email: customer.email,
  })

  const newCustomer = await db('customers')
    .select(selectArray)
    .where('id', newId)
    .first()

  return newCustomer
}

// Write / Create - Stamp(s)
export async function addStamps(
  id: number,
  count: number,
): Promise<Customer | undefined> {
  // First query to increment to stamp counts
  await db('customers').where({ id }).increment('total_stamps', count)

  // Second query to get the result back
  const result = await db('customers').select(selectArray).where({ id }).first()
  return result
}
