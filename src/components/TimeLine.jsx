import React from 'react'

function TimeLine({timeline}) {
  return (
    <>
    <div className='flex flex-col w-[80%] h-full'>
       <h3 className='font-semibold text-xl mb-2'>Timeline</h3>
    <ul className='space-y-2'>
      {timeline.map(item => (
        <li key={item.id} className='bg-white p-3 rounded shadow'>
          {item.time} - {item.task}
        </li>
      ))}
    </ul>
    </div>
   
    </>
  )
}

export default TimeLine