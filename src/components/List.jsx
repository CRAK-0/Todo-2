import React from "react";
import check from "../assets/check.svg";
import edit from "../assets/edit.svg";
import save from "../assets/save.svg";
import deletes from "../assets/delete.svg";

const List = ({ Todos, setTodos }) => {
  const updateTodo = (id, newtext) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text: newtext } : todo)),
    );
  };

  const editTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, edit: !todo.edit } : todo,
      ),
    );
  };

  const completeTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, complete: !todo.complete } : todo,
      ),
    );
  };
  const Delete = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };
  return (
    <>
      <div className="h-full w-full text-2xl font-black text-white ">
        {Todos.map((todo) => (
          <div key={todo.id} className="flex flex-rows justify-center m-5">
            <button
              className="rounded-l-2xl  border-2 h-15 w-15 text-xl active:scale-90 overflow-hidden"
              onClick={() => {
                completeTodo(todo.id);
              }}
            >
              <img src={check} alt="Complete" className="h-13" />
            </button>
            <input
              type="text"
              className={`h-15 w-1/2 bg-gray-600 p-2 ${todo.complete ? "line-through opacity-50" : ""}`}
              value={todo.text}
              readOnly={!todo.edit}
              onChange={(e) => updateTodo(todo.id, e.target.value)}
            />
            <button
              className="h-15 w-15 active:scale-90 bg-amber-400"
              onClick={() => {
                editTodo(todo.id);
              }}
            >
              {todo.edit ? (
                <img src={save} alt="Save" className="h-13" />
              ) : (
                <img src={edit} alt="Edit" className="h-13" />
              )}
            </button>
            <button
              className="h-15 w-15 rounded-r-2xl active:scale-90 bg-red-500"
              onClick={() => Delete(todo.id)}
            >
              <img src={deletes} alt="Delete" className="h-13" />
            </button>
          </div>
        ))}
      </div>
    </>
  );
};

export default List;
