import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { CustomerData } from '../../models/customer'
import { getCustomerByPhone } from '../apis/customers'

function PhoneSearch() {
  const [phoneQuery, setPhoneQuery] = useState('')

  return (
    <div>
      <h2>Search by phone number:</h2>
      <input
        type="text"
        placeholder="Search by phone number"
        value={phoneQuery}
        onChange={(e) => setPhoneQuery(e.target.value)}
      />
    </div>
  )
}

export default PhoneSearch
