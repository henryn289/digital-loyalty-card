import request from 'superagent'
import { Customer, CustomerData } from '../../models/customer'

const rootURL = new URL(`api/v1`, document.baseURI)

// Read - One
export async function getCustomerByPhone(
  phone: string,
): Promise<Customer | undefined> {
  const response = await request.get(`${rootURL}/customers?phone=${phone}`)
  return response.body
}

// Write / Create - Customer
export async function addCustomer(customer: CustomerData): Promise<Customer> {
  const response = await request.post(`${rootURL}/customers`).send(customer)
  return response.body
}

// Write / Create -Stamp(s)
export async function addStamps(
  id: number,
  count: number,
): Promise<Customer | undefined> {
  const response = await request
    .patch(`${rootURL}/customers/${id}/stamp`)
    .send({ count })
  return response.body
}
