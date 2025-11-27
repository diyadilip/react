import { useRef, useState} from "react"
export default function Demo2() {
    const [count1, setCount] = useState(0);
    const count2=useRef(0);
    var count3 = 0;

    function changeCount1(){
        setCount(count1+1);
    }
    function changeCount2(){
        count2.current = count2.current +1;
    }
    function changeCount3(){

    }

    return(
        <>
        <h1>Hello</h1>
        <button onClick={changeCount1}>change count1 value : {count1}</button>
        <button onClick={changeCount2}>change count2 value : {count2.current}</button>
        <button onClick={changeCount3}>change count3 value: {count3}</button>
        
        </>
    )
}