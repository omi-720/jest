import React, { useState } from "react";

interface Todo {
  id: number;
  text: string;
}

const TodoApp: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputText, setInputText] = useState("");

  const addTodo = () => {
    if (inputText.trim() !== "") {
      const newTodo: Todo = {
        id: Date.now(),
        text: inputText.trim(),
      };
      setTodos([...todos, newTodo]);
      setInputText("");
    }
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      addTodo();
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid #ccc",
        margin: "20px",
        borderRadius: "8px",
      }}
    >
      <h2>Todo App</h2>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Enter a todo..."
          data-testid="todo-input"
          style={{
            padding: "8px",
            width: "250px",
            fontSize: "16px",
            marginRight: "10px",
          }}
        />
        <button
          onClick={addTodo}
          data-testid="add-button"
          style={{
            padding: "8px 16px",
            fontSize: "16px",
            backgroundColor: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Add
        </button>
      </div>

      <div data-testid="todo-list">
        {todos.length === 0 ? (
          <p
            data-testid="no-todos-message"
            style={{ color: "#6c757d", fontStyle: "italic" }}
          >
            No todos yet. Add one above!
          </p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {todos.map((todo) => (
              <li
                key={todo.id}
                data-testid={`todo-item-${todo.id}`}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "10px",
                  marginBottom: "8px",
                  border: "1px solid #ddd",
                  borderRadius: "4px",
                  backgroundColor: "#f8f9fa",
                }}
              >
                <span data-testid={`todo-text-${todo.id}`} style={{ flex: 1 }}>
                  {todo.text}
                </span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  data-testid={`delete-button-${todo.id}`}
                  style={{
                    padding: "4px 8px",
                    fontSize: "14px",
                    backgroundColor: "#dc3545",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    marginLeft: "10px",
                  }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div style={{ marginTop: "15px", fontSize: "14px", color: "#6c757d" }}>
        Total todos: {todos.length}
      </div>
    </div>
  );
};

export default TodoApp;
