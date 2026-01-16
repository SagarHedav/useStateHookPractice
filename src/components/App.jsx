import React, { useState } from "react";

function App() {
  var [currentTime, setTime] = React.useState(new Date().toLocaleTimeString());
  setInterval(() => {
    setTime((currentTime = new Date().toLocaleTimeString()));
  }, 1000);
  return (
    <div className="container">
      <h1>{currentTime}</h1>
      <button>Get Time</button>
    </div>
  );
}

export default App;
