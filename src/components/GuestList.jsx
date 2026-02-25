

function GuestList({ guests }) {
  return (
    <>
    <div className="w-[80%] h-full flex flex-col">
      <h3 className='font-semibold text-xl mb-2'>GuestList</h3>
    <ul className='space-y-2'>
      {guests.map(guest => (
        <li key={guest.id} className='bg-white p-3 rounded shadow'>
         <span>{guest.name} - </span>
         <span className="text-sm"> {guest.status}</span> 
        </li>
      ))}
    </ul>
    </div>
    
    </>
  )
}

export default GuestList