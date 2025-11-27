import { useState } from "react";
export default function Demo4() {
    const [ count,setCount] = useState(0);
    const [bgcolor,setBgColor] = useState("red");
    function handleClick(){
        if(count % 4 ===0){
            setBgColor("green");
        }else if (count % 4 ===1){
            setBgColor("blue");
        }else if (count % 4 ===2) {
            setBgColor("yellow");
        } else {
            setBgColor("red");
        }
        switch (count % 4){
            case 0: {
                setBgColor("green");
                break;
            }    
            case 1: {
                setBgColor("blue");
                break;
            }
            case 2: {
                setBgColor("green");
                break;
            }
            default : {
                setBgColor("red");
            }

         }
         switch(bgcolor) {
                case "red": {
                setBgColor("green");
                break;
            } 
            case "green": {
                setBgColor("blue");
                break;
            }  
            case "blue": {
                setBgColor("yellow");
                break;
            }  
              default : {
                setBgColor("red");
                break;
            }  
         }
         setCount(count + 1);

    }
    return(
        <>
        <button onClick={handleClick} style={{backgroundColor: bgcolor}}> click ME</button>       
         </>
    )
}