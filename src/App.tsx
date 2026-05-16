import { TopBar, Timmer, StopWatch } from "./comoponents/index";
import "./App.css";
import { useState, useEffect } from "react";

const getDateTime = () => {
  const now = new Date();
  let hour = now.getHours();
  const minute = now.getMinutes();
  const second = now.getSeconds();

  const ampm = hour >= 12 ? "PM" : "AM";

  hour = hour % 12 || 12;

  const date = now.getDate();
  const year = now.getFullYear();

  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ];

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ];

  const day = days[now.getDay()];
  const month = months[now.getMonth()];

  console.log(
    `${day}, ${date} ${month} ${year}`
  );

  console.log(
    `${hour}:${minute}:${second} ${ampm}`
  );
  return {
    hour,
    minute,
    second,
    ampm,
    day,
    date,
    month,
    year,
  }
}

function App() {
  const [dateTime, setDateTime] = useState(getDateTime());
  
  useEffect(() => {
  const interval = setInterval(() => {
    setDateTime(getDateTime())
  }, 1000)

  return () => clearInterval(interval)
}, [])
  return (
    <div className="min-h-screen bg-gray-950 overflow-hidden relative text-white">
      {/* Top Bar */}
      <div className="relative z-10">
        <TopBar dateTime={dateTime}/>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col lg:flex-row  justify-center gap-10 px-6 py-12">

        {/* Timer Card */}
        <Timmer />

        {/* Divider */}
        <div className="hidden lg:block h-96 w-px bg-linear-to-b from-transparent via-white/20 to-transparent"></div>

        {/* Stopwatch Card */}
        <StopWatch />
      </div>
    </div>
  );
}

export default App;