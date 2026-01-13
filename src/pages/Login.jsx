import React, { useState } from 'react'
import axios from "axios";
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")
  const navigate = useNavigate();

  async function login() {

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      const res = await axios.post("http://localhost:3000/user/loginuser", {
        email: email,
        password: password
      });

      // Save token
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user_id", res.data.user.user_id);
      localStorage.setItem("role", res.data.user.role);
    
     

      // Check role
      if (res.data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/user");
      }

      alert("Login successfully");

    } catch (err) {
      console.log(err);
      alert("Login failed");
    }
  }

  return (
    <div className="w-full h-screen bg-[url('/bg.jpg')] bg-center bg-cover bg-no-repeat flex">
      <div className="w-[50%] h-full flex items-center justify-center flex-col">
        <img src="/logo.png" className="w-[400px] h-[100px] object-cover" />
        <h1 className="text-[50px] font-bold text-center text-primmary mt-[50px] ">
          Quick &<br />Accessible micro loan
        </h1>
      </div>
      <div className="w-[50%] h-full flex justify-center items-center">

        <div className="w-[500px] h-[650px] backdrop-blur-2xl shadow-2xl rounded-3xl flex justify-center items-center flex-col p-[30px]">

          <h1 className="mb-[20px] text-[40px] text-secondary font-bold ">Login</h1>

          <input
            type="email"
            placeholder="your email"
            onChange={(e) => { setemail(e.target.value) }}
            className="w-full h-[50px] border-2 border-accent rounded-lg p-[10px] text-[20px] mb-[20px] focus:outline-none focus:ring-accent2 focus:ring-2"
          />

          <input
            onChange={(e) => { setpassword(e.target.value) }}
            type="password"
            placeholder="your password"
            className="w-full h-[50px] border-2 border-accent rounded-lg p-[10px] text-[20px] focus:outline-none focus:ring-accent2 focus:ring-2"
          />

          <p className="w-full text-primmary mb-[20px] text-right">
            Froget your password? <Link to="#" className="italic">Reset here</Link>
          </p>

          <button
            onClick={login}
            className="w-full h-[50px] bg-accent text-primary rounded-lg border-2 border-accent font-bold text-[25px] hover:bg-transparent hover:text-secondary"
          >
            Login
          </button>

          <p className="text-secondary">
            Don't have an account? <Link to="/register" className="italic">Register hear</Link>
          </p>

        </div>
      </div>
      
    </div>
  )
}
