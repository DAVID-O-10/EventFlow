import { Routes, Route } from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import EventDetails from "./pages/EventDetails"
import { initialEvents } from "./data/events"
import { useEffect, useState } from "react"
import Landing from "./pages/Landing"
import Login from "./pages/Login"
import SignUp from "./pages/SignUp"

function App() {
  const [events, setEvents] = useState(() => {
   try {
    const stored = localStorage.getItem("events");
    return stored ? JSON.parse(stored) : initialEvents;
   } catch (err) {
    console.error("Failed to load events", err);
    return initialEvents;
   }
  });

  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

 

  const addEvent = (event) => {
    setEvents(prev => [...prev, event]);
  };

  const deleteEvent = (id) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  };

  return (
    <>
        <div className="w-full h-screen">
            <Routes>
              <Route path="/" element={<Landing/>}/>
              <Route path="/login" element={<Login/>}/>
              <Route path="/signup" element={<SignUp/>}/>
              <Route path="/dashboard" element={<Dashboard events={events} addEvent={addEvent} deleteEvent={deleteEvent}/>}/>
              <Route path="/events/:id" element={<EventDetails events={events}/>}/>
      </Routes>
        </div>
    
    </>
  )
}

export default App
