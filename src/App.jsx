import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";

const Login = () => {
  return <h2>Successfully Logined</h2>;
};

const Student = () => {
  return (
    <>
      <h4>Student Name : Pavani</h4>
      <h4>Roll no : 2400030627</h4>
    </>
  );
};

const App = () => {
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");

  return (
    <>
      Name:{" "} <input type="text" placeholder="Enter name" onChange={(e) => setName(e.target.value)}/>
      <br />
      Roll number:{" "} <input  type="text" placeholder="Enter Roll number" onChange={(e) => setRoll(e.target.value)}/>
       <br />
      Password:{" "} <input  type="password" placeholder="Enter Password"/>
      <br />
      <button onClick={() => alert("Successfully Logined")}>Login</button>
      <h5>Forgot Password?</h5>

      <BrowserRouter>
        <nav>
          <Link to="/student">Student details</Link>
        </nav>
        <Routes>
          <Route path="/student" element={<Student />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
