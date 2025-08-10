"use client";

import { useState } from "react";


export default function Counter(){
    const [count, setCount] = useState(0);
    return (
        <div className="text-4xl text-center mt-10 mb-10">

        <p>Count : {count}</p>
        <button onClick={() => setCount(count + 1)} className="bg-blue-600 hover:bg-blue-700
         text-white font-semibold py-2 px-4 rounded 
         shadow-md transition duration-200 mt-5">Increment</button>

         <button onClick={() => setCount(0)} className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded shadow-md transition duration-200 ml-5">Reset</button>

        </div>
    )
}