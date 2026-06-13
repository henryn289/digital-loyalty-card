import express from 'express'
import * as db from '../db/customers'

const router = express.Router()

// Read-one - GET /api/v1/customers
router.get('/:phone', async (req, res) => {
  try {
    const phone = req.params.phone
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
