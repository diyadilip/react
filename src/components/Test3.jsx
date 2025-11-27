import {useNavigate} from "react-router-dom";
export default function Test3(){
    const navigate = useNavigate();
    function handleClick1(){
        navigate("/");
    
    }
    function handleClick2(){
        navigate("/a");

    }
    return(
        <div>
            <button onClick={handleClick1}>GoTO 1</button>
            <button onClick={handleClick2}>GoTO 2</button>
            <h1>This is component3</h1>

        </div>
        
        
    )
}