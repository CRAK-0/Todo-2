import React, { useState, useEffect } from "react";
import Adder from "./components/Adder";
import List from "./components/List";

const App = () => {
  const [Todos, setTodos] = useState([]);
  useEffect(() => {
    //helps in getting the saved data if it is available
    const savedTodos = localStorage.getItem("todos");

    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(Todos));
  }, [Todos]);

  console.log(Todos);
  return (
    <>
      <div className="bg-black h-screen w-screen ">
        <Adder Todos={Todos} setTodos={setTodos} />
        <List Todos={Todos} setTodos={setTodos} />
      </div>
    </>
  );
};

export default App;
