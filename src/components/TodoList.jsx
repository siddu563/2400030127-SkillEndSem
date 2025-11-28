import React, { useState } from "react";

const TodoList = () => {
  const [selected, setSelected] = useState("");
  const [history, setHistory] = useState([]);

  const handleSelect = (e) => {
    const value = e.target.value;
    setSelected(value);

    if (value !== "") {
      const now = new Date();
      const time = now.toLocaleTimeString(); // hh:mm:ss
      setHistory([...history, { value, time }]);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1 style={{ color: "green", backgroundColor: "lightyellow", textAlign: "center" }}>
        ✅ Daily To-Do Tracker
      </h1>

      <form>
        <fieldset
          style={{
            display: "inline-block",
            padding: "20px 30px",
            border: "3px solid black",
            borderRadius: "10px",
            backgroundColor: "#f9f9f9",
            boxShadow: "5px 5px 15px rgba(0,0,0,0.3)",
            textAlign: "left",
            minWidth: "320px"
          }}
        >
          <legend style={{ fontWeight: "bold", fontSize: "18px" }}>Choose a Task</legend>

          <div style={{ textAlign: "center" }}>
            <select
              value={selected}
              onChange={handleSelect}
              style={{
                width: "250px",
                height: "40px",
                fontSize: "18px",
                border: "2px solid gray",
                borderRadius: "5px",
                textAlign: "center"
              }}
            >
              <option value="">-- Select a Task --</option>
              <option value="Morning Walk">🚶 Morning Walk</option>
              <option value="Milk Taken">🥛 Milk Taken</option>
              <option value="Breakfast Done">🍳 Breakfast Done</option>
              <option value="Homework Completed">📘 Homework Completed</option>
              <option value="Exercise">💪 Exercise</option>
              <option value="Reading Book">📖 Reading Book</option>
              <option value="Dinner Done">🍽 Dinner Done</option>
              <option value="Went to Sleep">😴 Went to Sleep</option>
            </select>
          </div>

          <div style={{ marginTop: "20px", fontSize: "18px" }}>
            {selected ? (
              <p>
                ✅ Current Task: <b>{selected}</b>
              </p>
            ) : (
              <p>⚡ Please select a task</p>
            )}
          </div>

          <hr />

          <div>
            <h3>📜 Task History</h3>
            {history.length === 0 ? (
              <p>No tasks recorded yet</p>
            ) : (
              <ul>
                {history.map((item, index) => (
                  <li key={index}>
                    {item.value} <span style={{ color: "gray" }}>({item.time})</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </fieldset>
      </form>
    </div>
  );
};

export default TodoList;
