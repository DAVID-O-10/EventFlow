import React from 'react'
import service from "../assets/dedicated-team-abstract-concept-vector-illustration_107173-28611-Photoroom.png"

function Services() {
  return (
    <>
     <section className='h-[60vh] w-full flex justify-center items-center gap-20'> 
            <div className='h-[90%] w-[50%] flex justify-center items-center'>
                <div className='bg-center bg-contain h-[90%] w-[70%]' style={{backgroundImage:`url(${service})`}}></div>
            </div>
            <div className='h-[90%] w-[50%] flex flex-col justify-center items-center'>
                 <h1 className='text-5xl font-medium mb-5'>Our Services</h1>
            <ul className='flex flex-col spac-y-2 font-medium'>
                <li>CREATE EVENTS</li>
                <li>EDIT EVENTS</li>
                <li>CALENDER REPRESENTATION</li>
                <li>DELETE EVENTS</li>
                <li>ADD GUESTS ,TIMELINE ,BUDGET.</li>
            </ul>
            </div>
        </section>
    </>
  )
}

export default Services