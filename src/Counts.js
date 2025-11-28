import { useState } from "react";
function Counts() {
    const [count, setCount] = useState(0);
    return (
        <div style={{ textAlign: "center", marginTop: "50px", fontSize: "20px" }}>
            <h1>Counts Page</h1>
            <div>Count : {count}</div>
            <button onClick={() => setCount(count + 1)}>Increase</button>
            <button onClick={() => setCount(count - 1)}>Decrease</button>
            <button onClick={() => setCount(0)}>Reset</button>
        </div>
    );

}
export default Counts;