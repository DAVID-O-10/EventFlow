

function Budget({budget}) {
  const total = budget.reduce(
    (sum, b) => sum + b.cost , 0
  );
  return (
    <>
    <div className='flex flex-col w-full h-full'>
       <h3 className='font-semibold text-xl mt-5 mb-2'>Budget</h3>
    <ul className='space-y-2 w-[80%]'>
      {budget.map(item => (
        <li key={item.id} className='flex justify-between bg-white p-3 rounded shadow'>
          <span>{item.item} </span> 
          <span>₦{item.cost}</span>
        </li>
      ))}
    </ul>

    <p className="font-semibold flex w-[80%] bg-white p-3 rounded shadow' mt-4">Total: ₦{total} </p>
    </div>
   
    </>
  )
}

export default Budget