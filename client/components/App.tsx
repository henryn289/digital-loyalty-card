import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'

import PhoneSearch from './PhoneSearch'
import LoyaltyCard from './LoyaltyCard'
import AddCustomer from './AddCustomer'
import { getCustomerByPhone } from '../apis/customers'

function App() {
  const [phoneQuery, setPhoneQuery] = useState('')

  const { data: customer } = useQuery({
    queryKey: ['phone', phoneQuery],
    queryFn: () => getCustomerByPhone(phoneQuery),
    enabled: phoneQuery.length >= 3, // Query only fires from 3rd input character
  })

  return (
    <>
      <header className="header">
        <h1>My Digital Loyalty Card</h1>
      </header>
      <section className="main">
        <PhoneSearch onSearch={setPhoneQuery} />
        <LoyaltyCard customer={customer} />
        {!customer && phoneQuery.length >= 3 && <AddCustomer />}
      </section>
    </>
  )
}

export default App
