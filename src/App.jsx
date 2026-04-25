import React, { useState } from "react";

const App = () => {
  const [data, setData] = useState({
    name: "",
    Date: "",
    Start: "",
    End: "",
  });
  const [list, setList] = useState([]);

  const handlechange = (e) => {
    //updating the object and saving the data into the setData
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev, // keep old values
      [name]: value, // update only the changed field
    }));
  };

  const handleAdd = () => {
    //add the object into the array from the data
    setList((prev) => [...prev, { ...data }]);
    setData({ name, Date, Start, End });
  };

  const handledelete = (index) => {
    setList((prev) => prev.filter((item, i) => i !== index));
  };

  console.log(list);

  return (
    <div
      className="h-screen w-full bg-zinc-900
 flex lg:flex-row flex-col text-zinc-400"
    >
      <div
        className="grid grid-rows-5 justify-items-center h-full w-full lg:w-1/2
"
      >
        <div className="text-5xl font-black">SET LIST</div>
        <input
          className="h-5/6 w-5/6 bg-zinc-800 border border-zinc-700
 font-bold text-2xl text-zinc-400 rounded-2xl"
          name="name"
          type="text"
          value={data.name}
          placeholder="Enter the Name of the Work"
          onChange={handlechange}
        />

        <input
          className="h-5/6 w-5/6 bg-zinc-800 border border-zinc-700
 font-bold text-2xl text-zinc-400 rounded-2xl"
          name="Date"
          type="date"
          value={data.Date}
          placeholder="Enter the Date"
          onChange={handlechange}
        />
        <div className="h-5/6 w-full grid-cols-[30%_70%] grid justify-center ">
          <div className="h-full flex text-center justify-center items-center text-4xl font-black">
            To :
          </div>
          <input
            className="h-23 w-2/4 bg-zinc-800 border border-zinc-700
 font-bold text-2xl text-zinc-400 rounded-2xl"
            name="Start"
            type="time"
            value={data.Start}
            placeholder="To:"
            onChange={handlechange}
          />
        </div>
        <div className="h-5/6 w-full grid-cols-[30%_70%] grid justify-center ">
          <div className="h-full flex text-center justify-center items-center text-4xl font-black">
            Till :
          </div>
          <input
            className="h-23 w-2/4 bg-zinc-800 border border-zinc-700
 font-bold text-2xl rounded-2xl"
            name="End"
            type="time"
            value={data.End}
            placeholder="Till:"
            onChange={handlechange}
          />
        </div>
        <button
          onClick={handleAdd}
          className="bg-indigo-600 hover:bg-indigo-500

 h-20 w-34 text-2xl text-black font-bold rounded-xl active:scale-90"
        >
          Save
        </button>
      </div>
      <div className="h-full w-full lg:w-1/2 bg-zinc-900 flex flex-col items-center">
        <div className="font-black text-5xl">List</div>
        <div className="h-full w-full bg-zinc-900 flex flex-wrap justify-center p-5 gap-2 overflow-auto text-zinc-400">
          {list.map((item, index) => (
            <div
              key={index}
              className="h-1/3 w-1/4 bg-zinc-800 hover:bg-zinc-700
 rounded-2xl justify-center grid grid-rows-4 "
            >
              <p className="h-full w-full flex flex-wrap overflow-auto">
                {item.name}
              </p>
              <p>{item.Date}</p>
              <p>
                {item.Start} - {item.End}
              </p>
              <div className="flex justify-center items-center h-full w-full text-white">
                <button
                  onClick={() => handledelete(index)}
                  className="bg-violet-800 hover:bg-violet-500
 active:scale-90 rounded-2xl h-3/4 w-20 "
                >
                  X
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
