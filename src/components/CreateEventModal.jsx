import { useState } from 'react';
import {v4 as uuid} from 'uuid';

function CreateEventModal({close, addEvent}) {
    const [form, setForm] = useState({
        title: "",
        date: "",
        location: "",
        description: "",
    });

    const [guests, setGuests] = useState([]);
    const [budget, setBudget] = useState([]);
    const [timeline, setTimeline] = useState([]);

    const [guestName, setGuestName] = useState("");
    const [guestStatus, setGuestStatus] = useState("")
    const [budgetItem, setBudgetItem] = useState("");
    const [budgetCost, setBudgetCost] = useState("");
    const [timelineTime, setTimelineTime] = useState("");
    const [timelineTask, setTimelineTask] = useState("");

    const addGuest = () => {
        if (!guestName || !guestStatus) return;
        setGuests([
            ...guests,
            {id: uuid(), name: guestName, status: String(guestStatus)},
        ]);
        setGuestName("");
        setGuestStatus("");
    };

    const addBudgetItem = () => {
        if (!budgetItem || !budgetCost) return;
        setBudget([
            ...budget,
            {id: uuid(), item: budgetItem, cost: Number(budgetCost)},
        ]);
        setBudgetItem("");
        setBudgetCost("");
    };

    const addTimeline = () => {
        if (!timelineTime || !timelineTask) return;
        setTimeline([
            ...timeline,
            {id: uuid(), time: timelineTime, task: timelineTask},
        ]);
        setTimelineTime("");
        setTimelineTask("");
    }

    const submit = () => {
        addEvent({
            id:uuid(),
            ...form,
            guests,
            budget,
            timeline,
        });
        close();
    }
  return (
    <>
    <div className='fixed inset-0 bg-black/50 flex items-center justify-center w-full h-screen'>
    <div className='bg-white p-6 pl-20 rounded-sm w-[80%] h-[96%] overflow-scroll overflow-x-hidden flex flex-col justify-center space-y-3 z-50'>
        <h3 className='font-semibold text-3xl mt-15'>Create Event</h3>

        <input className='border-2 p-3 w-[85.5%] h-[6vh] rounded-md mb-3 focus:outline-none focus:border-indigo-600' placeholder='Title' onChange={e => setForm({ ...form, title: e.target.value})} />

        
        <div className='w-[90%] h-fit grid grid-cols-1 md:grid md:grid-cols-2 lg:grid lg:grid-cols-2'>
            <div className='row-span-2'>
               <h4 className='font-semibold mb-2'>Timeline</h4>
           <div className='flex flex-col gap-2'>
            <input className='border-2 p-2 w-[85.5%] h-[6vh]  rounded-md mb-3 focus:outline-none focus:border-indigo-600' placeholder='Time' value={timelineTime} onChange={(e) => setTimelineTime(e.target.value)} />

            <input className='border-2 p-2 w-[85.5%] h-[6vh]  rounded-md mb-3 focus:outline-none focus:border-indigo-600' placeholder='Task' value={timelineTask} onChange={(e) => setTimelineTask(e.target.value)} />

            <button onClick={addTimeline} className='bg-indigo-600 text-white px-3 py-1 w-[50%] rounded-md'>Add Timeline</button>
           </div>

           <ul className='mt-2 space-y-1 w-[85.5%] h-fit border-2 border-black/5 rounded-md pl-2'>
            {timeline.map((t) => (
                <li key={t.id} className='font-medium'>
                    {t.time} - {t.task}
                </li>
            ))}
           </ul>
            </div>
            <div>
               <h4 className='font-semibold mb-2'>Date</h4>
             <input type="date" className='border-2 p-2 w-[90%] h-[6vh] rounded-md mb-3 focus:outline-none focus:border-indigo-600' onChange={e => setForm({ ...form, date: e.target.value})}/>  
            </div>

            <div>
                 <h4 className='font-semibold mb-2'>Location</h4>
        <input className='border-2 p-2 w-[90%] h-[6vh] rounded-md mb-3 focus:outline-none focus:border-indigo-600' placeholder='Location' onChange={e => setForm({ ...form, location: e.target.value })}/>
            </div>
       
        </div>

       <div className='w-[92.5%] h-fit grid grid-cols-1 md:grid md:grid-cols-2 lg:grid lg:grid-cols-2'>
          <div>
           <h4 className='font-semibold mb-2'>Guests</h4>
           <div className='flex flex-col gap-2'>
            <input className='border-2 p-2 w-[85.5%] h-[6vh]  rounded-md mb-3 focus:outline-none focus:border-indigo-600' placeholder='Guest Name' value={guestName} onChange={(e) => setGuestName(e.target.value)} />

            <input className='border-2 p-2 w-[85.5%] h-[6vh]  rounded-md mb-3 focus:outline-none focus:border-indigo-600' placeholder='Guest Status' value={guestStatus} onChange={(e) => setGuestStatus(e.target.value)} />

            <button onClick={addGuest} className='bg-indigo-600 text-white px-3 py-1 w-[50%] rounded-md'>Add Guest</button>
           </div>

           <ul className='mt-2 space-y-1 w-[85.5%] h-fit border-2 border-black/5 rounded-md pl-2'>
            {guests.map((g) => (
                <li key={g.id} className='font-medium'>
                    {g.name} - {g.status}
                </li>
            ))}
           </ul>
        </div>

        <div>
           <h4 className='font-semibold mb-2'>Budget</h4>
           <div className='flex flex-col gap-2'>
            <input className='border-2 p-2 w-[85.5%] h-[6vh]  rounded-md mb-3 focus:outline-none focus:border-indigo-600' placeholder='Item' value={budgetItem} onChange={(e) => setBudgetItem(e.target.value)} />

            <input type="number" className="border-2 p-2 w-[85.5%] h-[6vh] rounded-md mb-3 focus:outline-none focus:border-indigo-600" placeholder="Cost" value={budgetCost} onChange={(e) => setBudgetCost(e.target.value)} />


            <button onClick={addBudgetItem} className='bg-indigo-600 text-white px-3 py-1 w-[50%] rounded-md'>Add Budget</button>
           </div>

           <ul className='mt-2 space-y-1 w-[85.5%] h-fit border-2 border-black/5 rounded-md pl-2'>
            {budget.map((b) => (
                <li key={b.id} className='font-medium'>
                    {b.item} - {b.cost}
                </li>
            ))}
           </ul>
        </div>
       </div>

       <div className='w-[85.5%] h-[15vh]'>
        <textarea rows={10} className='border-2 p-2 w-full h-[10vh] rounded-md mb-3 focus:outline-none focus:border-indigo-600 resize-none leading-relaxed' placeholder='Describe the event' onChange={(e) => setForm({...form, description: e.target.value})}/>
       </div>
         

        <div className='w-[85.5%] h-[7vh] flex justify-end gap-2'>
            <button onClick={close} className='bg-black/5 text-indigo-600 px-4 py-2 rounded'>Cancel</button>
            <button onClick={submit} className='bg-indigo-600 text-white px-4 py-2 rounded'>Save Event</button>
        </div>
    </div>
    </div>
    </>
  )
}

export default CreateEventModal