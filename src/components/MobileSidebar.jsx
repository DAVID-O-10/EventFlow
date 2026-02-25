import { Link } from "react-router-dom";


function MobileSidebar({open, close}) {
    if (!open) return null;
  return (
    <>
     <div className='fixed z-50 bg-black/50  w-full h-screen' onClick={close}>
     <aside className='h-screen w-[60%] bg-linear-to-r from-slate-900 via-slate-800 to-indigo-900 float-left fixed z-50 flex flex-col'>
        <div className='h-[15%] w-full flex justify-between  items-center text-2xl lg:text-3xl font-semibold pl-5 text-white'>
            <h1>EventFlow</h1>
        </div>
        <ul className='h-[80%] w-full font-medium text-[17px] pl-5 flex flex-col gap-5 text-white'>
        <Link to="/"><div id='link' className='flex items-center gap-2'><div className='bg-indigo-600 h-[60%] w-1  rounded-xl'></div><li>Dashboard</li></div></Link>
       <Link to="/events/:eventId"><div id='link'><li>EventDetails</li></div></Link>
        </ul>
    </aside>
     </div>
    
    </>
  )
}

export default MobileSidebar