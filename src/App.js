import {BrowserRouter as Router,Route,Routes,Link} from "react-router-dom";
import Todo from "./Todo"
import Counts from "./Counts";
import Home from "./Home";
import Design from "./Design";  
// import { useState } from "react";
// function Head() {
//   return <h2>try this one</h2>
// }
// function Variable(props) {
//   return <p>my name is {props.name}</p>
// }
function App() {
  return (
    <Router>
      
    <div style={{ textAlign: "center" ,marginTop:"50px",fontSize:"20px"}}>
      <nav>
        <Link style={{margin:"10px"}} to="/">Home</Link>
        <Link style={{margin:"10px"}} to="/counts">Counts</Link>
        <Link style={{margin:"10px"}} to="/todo">Todo</Link>
        <Link style={{margin:"10px"}} to="/design">Design</Link>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/counts" element={<Counts/>}/>
        <Route path="/todo" element={<Todo/>}/>
        <Route path="/design" element={<Design/>}/>
      </Routes>
      </nav>

      <h1>Hello World</h1>
      {/* <Head />
      <Variable name="Aman" />
      <Variable name="Kumar" />
      <div>Count : {count}</div>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
      <button onClick={() => setCount(0)}>Reset</button> */}

    </div>
    </Router>
  );
}

export default App;
