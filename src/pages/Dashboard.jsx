import EventCard from "../components/EventCard"
import MobileSidebar from "../components/MobileSidebar"
import Header from "../components/Header"
import Sidebar from "../components/Sidebar"
import { useState } from "react"


function Dashboard({events, addEvent ,deleteEvent}) {

   const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <Sidebar/>
      <MobileSidebar open={mobileOpen} close={() => setMobileOpen(false)}/>
      <Header openMobile={() => setMobileOpen(true)} addEvent={addEvent}/>
    <section className='w-full h-full lg:h-[92vh] float-right lg:float-end lg:pl-55'>
        <div className='h-fit w-full '>
      <div className=' w-full pl-7 mb-3 mt-5 items-end '>
        <h1 className='font-medium'>Upcoming Events</h1>
      </div>
      <div className='h-[90%] w-full pl-7 grid grid-cols-1 md:grid md:grid-cols-2 lg:grid lg:grid-cols-3 justify-center items-center'>
        {events.map(event => (
          <EventCard key={event.id} event={event} deleteEvent={deleteEvent}/>
        ))}
      </div>
    </div>
    </section>
    
    </>
  )
}

export default Dashboard