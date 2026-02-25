import { useParams } from "react-router-dom"
import TimeLine from "../components/TimeLine";
import GuestList from "../components/GuestList"
import Budget from "../components/Budget";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import Sidebar from "../components/Sidebar";
import MobileSidebar from "../components/MobileSidebar";
import Header from '../components/Header'
import { useState } from "react";


function EventDetails({events}) {
  const {id} = useParams();

  const event = events.find(e => e.id === id);

  if (!event) return <p>Event not found</p>;

  const eventDate = new Date(event.date);

  const [mobileOpen, setMobileOpen] = useState(false)
  return (
    <>
      <Sidebar/>
      <MobileSidebar open={mobileOpen} close={() => setMobileOpen(false)}/>
      <Header openMobile={() => setMobileOpen(true)}/>
    <section className=' w-full lg:w-[180vh] h-fit lg:float-right pl-10 bg-slate-100'>
      <h2 className="text-2xl font-semibold">{event.title}</h2>
      <h3 className="text-xl font-medium">{event.location} - {event.date}</h3>
      <div className="w-full h-[50%] grid grid-cols-1 md:grid md:grid-cols-2 lg:grid lg:grid-cols-2">
        <TimeLine timeline={event.timeline}/>
      <GuestList guests={event.guests}/>  
      </div>
        
      <div className="w-full h-[50%] grid grid-cols-1 md:grid md:grid-cols-2 lg:grid lg:grid-cols-2">
        <div>
          <Budget budget={event.budget}/>
        </div>
      

      
      <div className="mt-5 rounded-md">
        <h3 className="font-semibold text-xl mb-3">Calender</h3>
        <Calendar 
        value={eventDate}
        tileClassName={({date, view}) => {
          if(
            view === "month" &&
            date.toDateString() === eventDate.toDateString()
          ){
            return "event-day";
          }
        }}
        />
      </div>
      </div>  
      
    </section>
    </>
  )
}

export default EventDetails