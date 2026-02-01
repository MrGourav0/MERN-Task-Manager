import React, { useState, useEffect } from "react";

function Tasks() {
  const [input, setInput] = useState("");
  const [list, setList] = useState([]);

  
  useEffect(() => {
    fetch("http://localhost:5000/api/tasks")
      .then((res) => res.json())
      .then((data) => setList(data));
  }, []);


  function handleAdd() {
    if (!input.trim()) return;

    fetch("http://localhost:5000/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: input }),
    })
      .then((res) => res.json())
      .then((newTask) => {
        setList([...list, newTask]);
        setInput("");
      });
  }

  function handleDelete(id) {
    fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: "DELETE",
    }).then(() => {
      setList(list.filter((task) => task._id !== id));
    });
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white p-4 sm:p-6 rounded-lg shadow-md">

        <input
          type="text"
          placeholder="Write something here"
          className="w-full bg-amber-200 rounded-md px-3 py-2"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          className="w-full mt-3 bg-gray-400 rounded-md py-2"
          onClick={handleAdd}
        >
          Add Task
        </button>

        <ul className="mt-4 space-y-2">
          {list.map((item) => (
            <li
              key={item._id}
              className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 bg-gray-100 px-3 py-2 rounded-md"
            >
              <span className="break-words">{item.text}</span>

              <button
                className="bg-red-400 rounded-md px-3 py-1 w-full sm:w-auto"
                onClick={() => handleDelete(item._id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}

export default Tasks;
