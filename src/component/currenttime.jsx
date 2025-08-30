import { useState, useEffect } from "react";

function Currenttime() {
  const [ct, setCt] = useState(new Date());

  useEffect(() => {
    
    const timer = setInterval(() => {
      setCt(new Date());
    }, 1000);

  
    return () => clearInterval(timer);
  }, []);

  return (
    <p className="lead">
      This is the current time: {ct.toLocaleDateString()} -{" "}
      {ct.toLocaleTimeString()}
    </p>
  );
}

export default Currenttime;
