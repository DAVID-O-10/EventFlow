import { Link } from 'react-router-dom'

function Sidebar() {
  return (
    <>
    <aside className='h-screen w-[16%] bg-linear-to-r from-slate-900 via-slate-800 to-indigo-900 float-left fixed lg:flex flex-col hidden md:hidden'>
        <div className='h-[15%] w-full flex items-center text-3xl font-semibold pl-5 text-white'>
            <h1>EventFlow</h1>
        </div>
        <ul className='h-[80%] w-full font-medium text-[17px] pl-5 flex flex-col gap-5 text-white'>
          <Link to="/"><div id='link'><li>Home</li></div></Link>
        <Link to="/dashboard"><div id='link' className='flex items-center gap-2'><li>Dashboard</li></div></Link>
       <Link to="/events/:eventId"><div id='link'><li>EventDetails</li></div></Link>
        </ul>
    </aside>
    </>
  )
}

export default Sidebar