import React, { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/hello")
      .then(res => res.text())
      .then(data => setMessage(data))
      .catch(err => console.error("Error fetching backend:", err));
  }, []);

  return (
    <div>
      <h1>Frontend + Backend Demo</h1>
      <p>{message}</p>
    </div>
  );
}

export default App;