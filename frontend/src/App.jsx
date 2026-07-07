import "./App.css";
import {useEffect, useState} from "react";
import api from "./api";

function App() {
    const [todos, setTodos] = useState([]);
    const [title, setTitle] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState("");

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

    const addTodo = async () => {

        const trimmedTitle = title.trim();

        if (!trimmedTitle) {
            return;
        }

        try {

            await api.post("/todos", {
                title: trimmedTitle,
                completed: false,
            });

            setTitle("");
            loadTodos();

        } catch (error) {
            console.error("Error adding todo:", error);
        }

    };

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

    const updateTodo = async (todo, newTitle) => {

        const trimmedTitle = newTitle.trim();

        if (!trimmedTitle) {
            setEditingId(null);
            return;
        }

        try {

            await api.put(`/todos/${todo.id}`, {
                title: trimmedTitle,
                completed: todo.completed,
            });

            setEditingId(null);
            loadTodos();

        } catch (error) {
            console.error(error);
        }
    };

    const deleteTodo = async (id) => {
        try {
            await api.delete(`/todos/${id}`);
            loadTodos();
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="container">
            <h2>Todo List</h2>

            <form
                className="todo-form"
                onSubmit={(e) => {
                    e.preventDefault();
                    addTodo();
                }}
            >
                <input
                    type="text"
                    placeholder="Enter Todo..."
                    value={title}
                    onChange={(e) => {
                        const value = e.target.value;

                        if (value.startsWith(" ")) return;

                        setTitle(value);
                    }}

                />

                <button>Add</button>
            </form>

            <ul className="todo-list">
                {todos.length === 0 ? (
                    <p className="empty">No Todos Found</p>
                ) : (
                    todos.map((todo) => (
                        <li className="todo-item" key={todo.id}>

                            <input
                                type="checkbox"
                                checked={todo.completed}
                                onChange={() => toggleTodo(todo)}
                            />

                            {editingId === todo.id ? (

                                <input
                                    className="edit-input"
                                    autoFocus
                                    value={editTitle}
                                    onChange={(e) => setEditTitle(e.target.value)}
                                    onBlur={() => updateTodo(todo, editTitle)}
                                    onKeyDown={(e) => {

                                        if (e.key === "Enter") {
                                            updateTodo(todo, editTitle);
                                        }

                                        if (e.key === "Escape") {
                                            setEditingId(null);
                                        }

                                    }}
                                />

                            ) : (

                                <span
                                    className={todo.completed ? "todo-text completed" : "todo-text"}
                                    onClick={() => {
                                        setEditingId(todo.id);
                                        setEditTitle(todo.title);
                                    }}
                                >
            {todo.title}
        </span>

                            )}

                            <button
                                className="delete-btn"
                                onClick={() => deleteTodo(todo.id)}
                            >
                                ✕
                            </button>

                        </li>
                    ))
                )}
            </ul>
        </div>
    );
}

export default App;