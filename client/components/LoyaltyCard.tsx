import { useState } from 'react'

function LoyaltyCard() {
  const [pendingStamps, setPendingStamps] = useState(0)

  //Hardcoded
  const totalStamps = 3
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
    addStamps(customer.id, pendingStamps)
    setPendingStamps(0)
  }

  return (
    <div>
      <h2>LOYALTY CARD</h2>
      <p>Complete the following stamps to get rewards</p>

      <div>
        {Array.from({ length: 10 }, (_, i) => {
          const isFilled = i < cardPosition
          const isPending =
            i >= cardPosition && i < cardPosition + pendingStamps
          return (
            <div key={i} onClick={() => handleSlotClicked(i)}>
              {isFilled ? '*' : isPending ? '◑' : '○'}
            </div>
          )
        })}
      </div>
      {pendingStamps > 0 && (
        <>
          <button onClick={handleCancel}>Cancel</button>
          <button onClick={handleConfirm}>Confirm ({pendingStamps})</button>
        </>
      )}

      <p>10 Queen Street, Auckland 1010 </p>
      <p>The Shop | 09 678 6789 | www.theshop.co.nz </p>
    </div>
  )
}

export default LoyaltyCard
