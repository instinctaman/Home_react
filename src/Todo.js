import { useState } from "react";
function Todo() {
    const [task, setTask] = useState(""); // input field value
    const [todos, setTodos] = useState([]); // list of tasks
    const addTask = () => {
        if (task.trim() === "") return; // prevent empty tasks
        setTodos([...todos, task]); // adds new task at the end of the array.
        setTask(""); // clear input
    };
    const deleteTask = (index) => {
        const newTodos = todos.filter((_, i) => i !== index);
        setTodos(newTodos);
    };
    return (
        <div style={{ textAlign: "center", marginTop: "50px", fontSize: "20px", transition: "all 0.3s ease" }}>
            <h1>Todo Page</h1>
            <input
                type="text"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                placeholder="Enter a task"
            />
            <button onClick={addTask}>Add Task</button>
            <ul style={{ listStyleType: "none", padding: 0 }}>
                {todos.map((todo, index) => (
                    <li key={index} style={{ margin: "10px 0" }}>
                        {todo}{" "}
                        <button onClick={() => deleteTask(index)}>Delete ❌</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
export default Todo;