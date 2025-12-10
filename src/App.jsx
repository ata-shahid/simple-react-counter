/* eslint-disable no-unused-vars */
import "./App.css"
import {use, useState} from "react";

export default function App(){
  // State for the main counter value
  const[count,setCount]=useState(0)
  
  // State for the custom input value that user wants to set
  const[countSet,setCountSet]=useState(0)
 
  
  return(
    <>
      {/* Display the current counter value */}
      <h1> Counter is {count}</h1>
      <div className="card"> Count is {count}</div>
      
      {/* Counter control buttons */}
      <div>
        {/* Increment button - adds 1 to counter */}
        <button 
          onClick={()=>setCount(count+1)}
          style={{margin: "0 5px"}}
        >Increase</button>
        
        {/* Decrement button - subtracts 1 but prevents going below 0 */}
        <button 
          onClick={()=>setCount((count)=> Math.max(count-1,0))}
          style={{margin: "0 5px"}}
        >Decrease</button>
        
        {/* Reset button - sets counter back to 0 */}
        <button 
          onClick={()=>setCount((count)=>0)}
          style={{margin: "0 5px"}}
        >Reset</button>
      </div>
      
      {/* Custom value setter section */}
      <div style={{margin: "20px 0"}}>
        {/* Controlled input for custom counter value */}
        <input
          style={{
            width: "100px",
            border: "1px solid white",
            margin: "0 5px",
            padding: "0.6em 1.2em"
          }}
          value={countSet} 
          onChange={(e)=>setCountSet(Number(e.target.value))} 
          type="text" 
        />

        {/* Button to apply the custom value and reset input */}
        <button 
          onClick={()=>{setCount(Number(countSet));setCountSet(0)}} 
          style={{margin: "0 5px"}}
        >Set to {countSet}</button>
      </div>
    
    </>
  )
}

