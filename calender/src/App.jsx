import { useState } from "react";

function App() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  let days = 0;

  if (startDate && endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);

    days =(end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24);
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Booking Calendar</h2>
      <label>Start Date:</label>
      <input
        type="date"
        value={startDate}
        onChange={(e) => setStartDate(e.target.value)}
      />
      <br />
      <br />
      <label>End Date:</label>
      <input
        type="date"
        value={endDate}
        onChange={(e) => setEndDate(e.target.value)}
      />

      <h3>Total Days: {days}</h3>
    </div>
  );
}

export default App;