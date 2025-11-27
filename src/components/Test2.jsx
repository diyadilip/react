import {useNavigate} from "react-router-dom";
export default function Test2(){
    const navigate = useNavigate();
    function handleClick1(){
        navigate("/");

    }
    function handleClick3(){
        navigate("/b");

    }
    return(
        <div>
            <button onClick={handleClick1}>GoTO 1</button>
            <button onClick={handleClick3}>GoTO 3</button>
            <h1>This is component2</h1>

        </div>
    )
}