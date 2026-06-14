import { useMutation, useQueryClient } from '@tanstack/react-query'

import PhoneSearch from './PhoneSearch'
import LoyaltyCard from './LoyaltyCard'
import AddCustomer from './AddCustomer'

function App() {
  // const queryClient = useQueryClient()
  // const mutation = useMutation({
  //   mutationFn: getCustomerByPhone,
  //   onSuccess: () => {
  //     queryClient.invalidateQueries({ queryKey: ['phone'] })
  //   },
  // })
  return (
    <>
      <header className="header">
        <h1>My Digital Loyalty Card</h1>
      </header>
      <section className="main">
        <PhoneSearch />
        <LoyaltyCard />
        <AddCustomer />
      </section>
    </>
  )
}

export default App
