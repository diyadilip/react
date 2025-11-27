import { useState } from "react";

export default function Demo3(){
    const[light, setLight]=useState("green");
    function handleChange() {
        if (light === "red") {
            setLight("green");
        } else {
            setLight("red") ;
               }
    }
//      console .log("Hai");
//      console.log(12>3 && "Hello"); condition true -> Output is RHS value("Hello")
//      console.log(12<3 && "Hello"); condition false -> Output is LHS value(false)
//      console.log(12>3 || "Hello"); condition true-> Output is LHS value(true)
//      console.log(12<3 || "Hello"); condition false -> Output is RHS value ("Hello")

return (
    <div>
        <button onClick={handleChange} style ={{ backgroundColor: light }}>Click Me</button>
        {/* { {light === "red" && <h1 style={{ color: light }}>The car must stop</h1>} }
        { {light === "red" || <h1 style={{ color:light}}>The car can go</h1>} } */}
        {
            light === "red"
            ?
            <h1 style ={{ color: light }}> The car must stop</h1>
            :
            <h1 style = {{ color:light }}> The car can go</h1>
         }
        </div>
 )
 }