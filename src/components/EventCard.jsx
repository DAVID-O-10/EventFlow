import { Link } from 'react-router-dom';
import tech from '../assets/marten-bjork-rH8O0FHFpfw-unsplash.jpg'

function EventCard({event, deleteEvent}) {
  const totalBudget = event.budget.reduce((acc, item) => acc + item.cost, 0);
  return (
    <>
      <Link to={`/events/${event.id}`}>
       <div>
      <div className='h-[25vh] w-[90%] bg-white rounded-md font-medium'>
          <div className='h-[70%] w-full rounded-t-md bg-center bg-cover text-white flex flex-col justify-center pl-4' style={{backgroundImage:`url(${tech})`}}>
            <h1>{event.title}</h1>
            <p>{event.date}</p>
            <p>📍{event.location}</p>
          </div>
          <div className='h-[30%] w-full rounded-b-md flex items-center pl-4 gap-4'>
            <div className='h-[35%] w-[30%]  border-r-2 flex items-center text-[14px]'>
              <p>Guests: {event.guests.length}</p>
            </div>
            <p className='text-[14px] pr-12'>Budget: ₦{totalBudget}</p>
            <button onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if(window.confirm("ARE YOU SURE YOU WANT TO DELETE THIS EVENT?")){
                deleteEvent(event.id);
              }
            }} >🗑️</button>
          </div>
        </div>
      </div>
       </Link>
    </>
  )
}

export default EventCard