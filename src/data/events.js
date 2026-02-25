export const initialEvents = [
{
    id: "1",
    title: "Tech Meetup 2026",
    date: "2026-06-20",
    location: "Lagos",
    decription: "Tech Meetup 2026. A place to collaborate, express tech ideas and formulate the future.",
    timeline: [
        {id: "t1", task: "Book venue", time: "10:00 AM", completed: false},
        {id: "t2", task: "Speaker session", time: "12:00 AM", completed: false},
        {id: "t3", task: "Networking", time: "2:00PM", completed: false}
    ],
    guests:[
        {id: "g1", name: "David", status: "Confirmed"},
         {id: "g2", name: "Sarah", status: "Pending"},
         {id: "g3", name:"James", status: "Declined"}
    ],
    budget:[
        {id: "b1", item: "Venue", cost: 200000},
        {id: "b2", item: "Catering", cost: 150000},
        {id: "b3", item: "AV Rental", cost: 100000}
    ]
}
];