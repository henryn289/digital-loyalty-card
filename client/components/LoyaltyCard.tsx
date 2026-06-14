import { useState } from 'react'
import { Customer } from '../../models/customer'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { addStamps } from '../apis/customers'

interface Props {
  customer?: Customer
}

function LoyaltyCard({ customer }: Props) {
  const [pendingStamps, setPendingStamps] = useState(0)

  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: (count: number) => addStamps(customer!.id, count),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['phone'] })
    },
  })

  const totalStamps = customer?.totalStamps ?? 0 // If customer doesn't exist, return 0 stamp instead.
  const cardPosition = totalStamps % 10 // Modulo

  function handleSlotClicked(i: number) {
    //Only allow tapping next available slot
    if (i === cardPosition + pendingStamps) {
      setPendingStamps(pendingStamps + 1)
    }
  }

  function handleCancel() {
    setPendingStamps(0)
  }

  function handleConfirm() {
    if (!customer) return
    mutation.mutate(pendingStamps)
    setPendingStamps(0)
  }

  return (
    <div>
      <>
        <h2>LOYALTY CARD</h2>
        <p>Complete the following stamps to get rewards</p>
      </>
      <div>
        {customer && <p>{customer.name}</p>}
        {customer && (
          <p>
            {customer.phone} | {customer.email}
          </p>
        )}
      </div>

      <div>
        {Array.from({ length: 10 }, (_, i) => {
          const isFilled = i < cardPosition
          const isPending =
            i >= cardPosition && i < cardPosition + pendingStamps
          return (
            <button key={i} onClick={() => handleSlotClicked(i)}>
              {isFilled ? '*' : isPending ? '◑' : '○'}
            </button>
          )
        })}
      </div>
      {pendingStamps > 0 && (
        <>
          <button onClick={handleCancel}>Cancel</button>
          <button onClick={handleConfirm}>Confirm ({pendingStamps})</button>
        </>
      )}
      <>
        <p>10 Queen Street, Auckland 1010 </p>
        <p>The Shop | 09 678 6789 | www.theshop.co.nz </p>
      </>
    </div>
  )
}

export default LoyaltyCard
