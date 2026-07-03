import "./App.css";
import { useEffect, useState } from "react";
import api from "./api";

function App() {
    const [todos, setTodos] = useState([]);
    const [title, setTitle] = useState("");

    const loadTodos = async () => {
        try {
            const response = await api.get("/todos");
            setTodos(response.data);
        } catch (error) {
            console.error("Error loading todos:", error);
        }
    };

    useEffect(() => {
        loadTodos();
    }, []);

    // Add new todo
    const addTodo = async () => {
        if (title.trim() === "") {
            alert("Please enter a todo.");
            return;
        }

        try {
            await api.post("/todos", {
                title,
                completed: false,
            });

            setTitle("");
            loadTodos();
        } catch (error) {
            console.error("Error adding todo:", error);
        }
    };

    // Toggle completed
    const toggleTodo = async (todo) => {
        try {
            await api.put(`/todos/${todo.id}`, {
                title: todo.title,
                completed: !todo.completed,
            });

            loadTodos();
        } catch (error) {
            console.error("Error updating todo:", error);
        }
    };

    return (
        <div className="container">
            <h2>Todo List</h2>

            <div className="todo-form">
                <input
                    type="text"
                    placeholder="Enter Todo..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <button onClick={addTodo}>Add</button>
            </div>

            <ul className="todo-list">
                {todos.length === 0 ? (
                    <p className="empty">No Todos Found</p>
                ) : (
                    todos.map((todo) => (
                        <li onClick={() => toggleTodo(todo)} className="todo-item" key={todo.id}>
                            <input
                                type="checkbox"
                                checked={todo.completed}
                                onChange={() => toggleTodo(todo)}
                            />

                            <span
                                className={
                                    todo.completed
                                        ? "todo-text completed"
                                        : "todo-text"
                                }
                            >
              {todo.title}
            </span>
                        </li>
                    ))
                )}
            </ul>
        </div>
    );
}

export default App;