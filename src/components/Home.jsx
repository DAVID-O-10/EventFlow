import React from 'react'
import event from '../assets/marten-bjork-rH8O0FHFpfw-unsplash.jpg'

function Home() {
  return (
    <>
    <section className='w-full h-screen bg-center bg-cover flex items-center pl-15' style={{backgroundImage:`url(${event})`}}>
        <div className='w-[50%] h-fit'>
            <h1 className='text-9xl font-medium ' id='Flow'>EventFlow</h1>
            <p className='text-xl font-medium pl-2'>YOUR EVENT MANAGEMENT BESTIE IS HERE</p>
        </div>
    </section>
    </>
  )
}

export default Home