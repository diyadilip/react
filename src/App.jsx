//import { useState } from 'react'
//import Demo1 from "./components/Demo1.jsx"
//import Demo2 from './components/Demo2';
//import Demo3 from './components/Demo3';
import { BrowserRouter, Route, Routes } from "react-router-dom";
// import Test1 from "./components/Test1"
// import Test2 from "./components/Test2"
// import Test3 from "./components/Test3"
// import Demo4 from "./components/Demo4"
// import Addusers from "./components/Addusers";
// import Viewtable from "./components/Viewtable";
// import Editusers from "./components/Editusers";
//import Test4 from "./components/Test4";
//import Test5 from "./components/Test5";
import Test6 from "./components/Test6";
function App() {
  // const [count, setCount] = useState(0);
  // let a= 10;
  // function f1(){
  //   console.log("Function has been called!!");

  // }
  // let arr = [1, 2, 3, 4, 5, 6, 7];
  // let user ={
  //   userName: "abcd1",
  //   userAge: 21,
  //   userPlace: "tvm1"
  // };
  // const { userName: abc,userPlace} = user;
  // console.log(abc);

  return (
    <>
      {/* <h1>welcome to ooty nice to meet you!</h1>
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <Demo1 abc1={a} abc2={f1} abc3={arr} abc4={user}/> */}
      {/* <Demo2/>  */}
      {/* <Demo3/>  */}

      <BrowserRouter>
        <Routes>
          {/* < Route path="/" element={<Test1 />} />
          < Route path="/a" element={<Test2 />} />
          < Route path="/b" element={<Test3 />} />
          <Route path="/c" element={<Demo4 />}  />          */}
          {/* <Route path="/" element={<Addusers />} />
          <Route path="/v" element={<Viewtable />} />
          <Route path="/e" element={<Editusers />} /> */}
          {/* <Route path= "/" element={<Test4 />} /> */}
          {/* <Route path="/"  element={<Test5 />} /> */}
            <Route path="/"  element={<Test6 />} /> 
            
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
