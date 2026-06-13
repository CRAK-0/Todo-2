import React, { useState } from "react";
import download from "../assets/download.svg";

const Adder = ({ Todos, setTodos }) => {
  const [Data, setData] = useState("");
  const handleClick = (e) => {
    e.preventDefault();
    if (!Data.trim()) {
      return;
    }
    setTodos((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: Data,
        edit: false,
        delete: false,
        complete: false,
      },
    ]);
    setData("");
  };

  return (
    <>
      <div className="h-50 w-screen flex justify-center flex-row items-center">
        <input
          type="text"
          className="h-15 w-1/2 text-white text-2xl font-black rounded-l-2xl bg-gray-600"
          value={Data}
          onChange={(e) => {
            setData(e.target.value);
          }}
          placeholder="Work to add in list"
        />
        <button
          className="bg-green-500 h-15 w-15 rounded-r-2xl active:scale-90 text-xl"
          onClick={handleClick}
        >
          <img src={download} alt="Add" className="h-13" />
        </button>
      </div>
    </>
  );
};

export default Adder;
