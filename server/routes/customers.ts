import express from 'express'
import * as db from '../db/customers'

const router = express.Router()

// Read - One - Search by phone - GET /api/v1/customers
router.get('/', async (req, res) => {
  try {
    // Use Query Params instead of Route Params
    const phone = req.query.phone as string
    const currentCustomer = await db.getCustomerByPhone(phone)
    if (!currentCustomer) {
      res.sendStatus(404)
      console.error('Customer not found.')
      return
    }
    res.status(200).json(currentCustomer)
  } catch (e: unknown) {
    if (e instanceof Error) {
      console.error(e.message)
    } else {
      console.error(e)
    }
    res.sendStatus(500)
  }
})

// Add Customer - POST /api/v1/customers
router.post('/', async (req, res) => {
  try {
    const customerData = req.body
    const newCustomer = await db.addCustomer(customerData)
    res.status(201).json(newCustomer)
  } catch (e: unknown) {
    if (e instanceof Error) {
      console.error(e.message)
    } else {
      console.error(e)
    }
    res.sendStatus(500)
  }
})

// Add Stamps - PATCH /api/v1/customers
router.patch('/:id/stamp', async (req, res) => {
  try {
    const id = Number(req.params.id)
    const { count } = req.body // Or const count - req.body.count
    const updatedStamps = await db.addStamps(id, count)

    if (!updatedStamps) {
      res.sendStatus(404)
      return
    }
    res.status(200).json(updatedStamps)
  } catch (e: unknown) {
    if (e instanceof Error) {
      console.error(e.message)
    } else {
      console.error(e)
    }
    res.sendStatus(500)
  }
})

export default router
