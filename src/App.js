import React, { useState } from "react";

function App() {
  // Personal information
  const name = "Alex";
  const age = 20;
  const isStudent = true;

  // Hobbies
  const favoriteHobbies = ["Reading", "Hiking", "Coding"];

  // Message
  const [message, setMessage] = useState(
    "Click the button to see my enthusiasm!"
  );

  // for loop list
  const hobbyListFor = [];
  for (let i = 0; i < favoriteHobbies.length; i++) {
    hobbyListFor.push(<li key={i}>{favoriteHobbies[i]}</li>);
  }

  // Button handler
  function handleClick() {
    setMessage("Hello from React! I love my hobbies!");
  }

  // Heading color
  const headingColor = "lightblue";

  return (
    <div style={{ padding: "20px" }}>
      {/* Personal Info Card */}
      <div style={{ border: "1px solid black", padding: "10px" }}>
        <h2 style={{ backgroundColor: headingColor }}>Personal Details</h2>
        <p>Name: {name}</p>
        <p>Age: {age}</p>
        <p>Student: {isStudent.toString()}</p>
      </div>

      {/* Hobbies */}
      <h3>Hobbies (for loop)</h3>
      <ul>{hobbyListFor}</ul>

      <h3>Hobbies (map)</h3>
      <ul>
        {favoriteHobbies.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      {/* Button */}
      <button onClick={handleClick}>Show Enthusiasm</button>

      {/* Message */}
      <p>{message}</p>
    </div>
  );
}

export default App;
