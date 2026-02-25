import { useState } from "react"
import CreateEventModal from "./CreateEventModal";


function Navbar({openMobile, addEvent}) {
    const[open, setOpen] = useState(false);
  return (
    <>
    <nav className='h-[8vh] w-full lg:w-[84%] float-right flex justify-center align-middle bg-indigo-900 text-white sticky top-0'>
        <div className='h-full w-[95%] flex justify-between items-center'>
            <div className="flex items-center gap-4">
                <button className="lg:hidden" onClick={openMobile}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M4 18q-.425 0-.712-.288T3 17t.288-.712T4 16h16q.425 0 .713.288T21 17t-.288.713T20 18zm0-5q-.425 0-.712-.288T3 12t.288-.712T4 11h16q.425 0 .713.288T21 12t-.288.713T20 13zm0-5q-.425 0-.712-.288T3 7t.288-.712T4 6h16q.425 0 .713.288T21 7t-.288.713T20 8z"/></svg></button>
                <h1 className='text-xl font-semibold'>Event Planner Dashboard</h1>
            </div>
            <div className='flex justify-center items-center'>
                <button className='px-4 py-0.5 bg-gray-900/25 rounded-xl font-medium flex justify-between items-center gap-1' onClick={() => setOpen(true)}> <span className='text-[20px] font-black pb-1'>+</span> <span className="hidden md:flex lg:flex">Create Event</span> </button>
            </div>
        </div>
    </nav>

    {open && (
        <CreateEventModal
        close={() => setOpen(false)}
        addEvent={addEvent}
        />
    )}
    </>
  )
}

export default Navbar