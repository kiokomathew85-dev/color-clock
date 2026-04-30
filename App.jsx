import { format } from "date-fns";
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="container">
      <h1>Color Clock</h1>
      <p className="clock">
        {format(currentTime, "EEEE, MMMM do yyyy - HH:mm:ss")}
      </p>
    </div>
  );
}

export default App;