import React from 'react'
import question from '../assets/Pensive girl thinking flat vector illustration-Photoroom.png'

function About() {
  return (
    <>
    <section className='h-[60vh] w-full flex justify-center items-center gap-20 '> 
        <div className='h-[90%] w-[50%] flex justify-center items-center'>
            <div className='h-[70%] w-[70%] pt-5'>
               <h2 className='text-4xl font-medium mb-3'>Need A Website To Effectively Plan And Manage Your Events ?</h2> 
               <h3 className='text-2xl font-bold'>Use EventFlow where all you wish can come through.</h3>
            </div>
        </div>
        <div className='h-[90%] w-[40%] flex justify-center items-center'>
            <div className='bg-center bg-contain h-[90%] w-[70%]' style={{backgroundImage:`url(${question})`}}></div>
        </div>
    </section>
    </>
  )
}

export default About