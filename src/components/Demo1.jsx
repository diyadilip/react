//import App from "../App";

function Demo1({ abc1, abc2, abc3, abc4 }){
    let ar1 = [1, 2, 3, 4, 5];
    ar1.join()
    //const a =10;
    let b = 20;
    var c = 30;

    return(
        <>
        <h1>This is HTML code</h1>
        <h2 onClick={abc2}>prop #1</h2>
        <h2>prop #3{abc3.join(" hello ")}</h2>
        <h3>Hello {abc4.userName}</h3>
        </>
    );
}

export default Demo1;
