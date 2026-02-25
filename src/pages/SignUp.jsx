import React from 'react'
import { Link } from 'react-router-dom'

function SignUp() {
  return (
    <>
     <section className='w-full h-screen bg-white flex  justify-center items-center'>
        <div className='w-[30%] h-fit shadow-md shadow-indigo-700 rounded-2xl flex flex-col justify-between space-y-2 pb-5'>
            <div className='w-full h-fit flex flex-col items-center pt-5'>
                <h1 className='font-bold text-4xl' id='auth'>SignUp</h1>
                <p className='font-medium text-[16px]'>Create an account</p>
            </div>
            <div className='w-full h-fit '>
                <form action="" className='flex flex-col justify-center items-center pt-3'>
                    <input type="text" className='border-2 p-2 w-[85.5%] h-[6vh]  rounded-md mb-3 focus:outline-none focus:border-indigo-600' placeholder='Fullname' />
                    <input type="text" className='border-2 p-2 w-[85.5%] h-[6vh]  rounded-md mb-3 focus:outline-none focus:border-indigo-600' placeholder='Username' />
                    <input type="email" className='border-2 p-2 w-[85.5%] h-[6vh]  rounded-md mb-3 focus:outline-none focus:border-indigo-600' placeholder='Email' />
                    <input type="password" className='border-2 p-2 w-[85.5%] h-[6vh]  rounded-md mb-3 focus:outline-none focus:border-indigo-600' placeholder='Password' />
                </form>
            </div>
            <div className='w-full h-fit flex justify-center items-center space-x-5'>
            <Link to="/"> <button className='bg-slate-800/25 text-indigo-700 px-6 py-1 rounded'>Cancel</button> </Link>    
          <Link to="/dashboard"><button className='bg-indigo-600/25 text-white px-6 py-1 rounded'>Login</button></Link>  
            </div>
        </div>
    </section>
    </>
  )
}

export default SignUp