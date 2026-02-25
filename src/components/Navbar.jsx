import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/Modern EventFlow logo design.png'


function Navbar() {
  return (
    <>
     <nav className='h-[9vh] w-full flex justify-between align-middle bg-indigo-900/10 text-white fixed'>
        <div className='h-full w-[95%] flex justify-between items-center'>
            <div className="flex items-center gap-4">
                <img src={logo} alt="Eventflow Logo" className='w-auto h-50' />
            </div>
            <div className='flex justify-center items-center gap-4'>
             <Link to="/login"> <button className='px-6 py-1 bg-gray-900/25 rounded-xl font-medium flex justify-between items-center gap-1'> Login </button></Link>    
             <Link to="/signup"><button className='px-6 py-1 bg-gray-900/25 rounded-xl font-medium flex justify-between items-center gap-1'> SignUp </button></Link>      
            </div>
        </div>
    </nav>
    </>
  )
}

export default Navbar