import {useNavigate} from "react-router-dom";
export default function Test1(){
    const navigate = useNavigate();
    function handleClick2(){
        navigate("/a");
    }
    function handleClick3(){
        navigate("/b");

    }
    return(
        <div>
            <button onClick={handleClick2}>GoTO 2</button>
            <button onClick={handleClick3}>GoTO 3</button>
            <h1>This is component1</h1>

        </div>
        
        
    )
}