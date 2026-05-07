import {useState} from "react";
function App(){
    const [name,setName]=useState("");
    return(
        <>
        <h1>User Name:</h1>
        <input type="text" placeholder="Enter Name" value={name} 
        onChange={(e)=>setName(e.target.value)}/>
        <h2>{name}</h2>
        </>
    )

};
export default App;