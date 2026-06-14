interface Props {
  // Because setPhoneQuery in App.tsx takes a string and return nothing
  onSearch: (value: string) => void
}

function PhoneSearch({ onSearch }: Props) {
  return (
    <div>
      <h2>Search by phone number:</h2>
      <input
        type="text"
        placeholder="Search by phone number"
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  )
}

export default PhoneSearch
