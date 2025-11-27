import { useState } from "react";

export default function Demo5 () {
    const [count1, setCount1] = useState(0);
    const [count2, setCount2] = useState(0);
    return(
        <div>
            <button onClick={()=> setCount1(count1 + 1)}>count1 is {count1}</button>
            <br />
            <br />
            <button onClick={()=> setCount2(count2 + 1)}>count2 is {count2}</button>
        </div>
    )
}
