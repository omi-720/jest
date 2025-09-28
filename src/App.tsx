import React from "react";
import "./App.css";
import Counter from "./components/Counter";
import LoginForm from "./components/LoginForm";
import TodoApp from "./components/TodoApp";

function App() {
  return (
    <div className="App">
      <header
        className="App-header"
        style={{
          backgroundColor: "#282c34",
          color: "white",
          padding: "20px",
          textAlign: "center",
        }}
      >
        <h1>React Testing Library (RTL) Demo</h1>
        <p>Learn to test different types of React components using RTL</p>
      </header>

      <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
            gap: "20px",
          }}
        >
          <Counter />
          <LoginForm />
          <TodoApp />
        </div>
      </main>

      <footer
        style={{
          textAlign: "center",
          padding: "20px",
          color: "#666",
          borderTop: "1px solid #eee",
          marginTop: "40px",
        }}
      >
        <p>Built with React and tested with React Testing Library</p>
      </footer>
    </div>
  );
}

export default App;
