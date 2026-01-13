import React, { useState } from 'react'
import axios from "axios";
import { Link, useNavigate } from 'react-router-dom';

export default function Register() {
    const navigate = useNavigate();

    const [email, setemail] = useState("");
    const [name, setname] = useState("");
    const [phone, setphone] = useState("");
    const [password, setpassword] = useState("");
    const [cpassword, setcpassword] = useState("");
    const role = "user";

    async function register() {
        if (!email || !name || !phone || !password || !cpassword) {
            alert("Please fill all fields");
            return;
        }

        if (password !== cpassword) {
            alert("Passwords do not match");
            return;
        }

        try {
            const res = await axios.post("http://localhost:3000/user", {
                email: email,
                name: name,
                phone_number: phone,
                password: password,
                role:role
            });

            console.log(res.data);

            alert("Registration successful!");
            navigate("/login"); // SUCCESS → Navigate to login page

        } catch (err) {
            console.log(err);
            alert("Registration failed!");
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
                <div className="w-[500px] h-[700px] backdrop-blur-2xl shadow-2xl rounded-3xl flex justify-center items-center flex-col p-[30px]">

                    <h1 className="mb-[20px] text-[40px] text-secondary font-bold ">Register</h1>

                    <input
                        type="email"
                        placeholder="your email"
                        onChange={(e) => { setemail(e.target.value) }}
                        className="w-full h-[50px] border-2 border-accent rounded-lg p-[10px] text-[20px] mb-[20px] focus:outline-none focus:ring-accent2 focus:ring-2"
                    />

                    <input
                        type="text"
                        placeholder="your name"
                        onChange={(e) => { setname(e.target.value) }}
                        className="w-full h-[50px] border-2 border-accent rounded-lg p-[10px] text-[20px] mb-[20px] focus:outline-none focus:ring-accent2 focus:ring-2"
                    />

                    <input
                        type="number"
                        placeholder="your Phone number"
                        onChange={(e) => { setphone(e.target.value) }}
                        className="w-full h-[50px] border-2 border-accent rounded-lg p-[10px] text-[20px] mb-[20px] focus:outline-none focus:ring-accent2 focus:ring-2"
                    />

                    <input
                        type="password"
                        placeholder="your password"
                        onChange={(e) => { setpassword(e.target.value) }}
                        className="w-full h-[50px] border-2 border-accent rounded-lg p-[10px] text-[20px] mb-[20px] focus:outline-none focus:ring-accent2 focus:ring-2"
                    />

                    <input
                        type="password"
                        placeholder="confirm password"
                        onChange={(e) => { setcpassword(e.target.value) }}
                        className="w-full h-[50px] border-2 border-accent rounded-lg p-[10px] text-[20px] mb-[20px] focus:outline-none focus:ring-accent2 focus:ring-2"
                    />

                    <button
                        onClick={register}
                        className='w-full h-[50px] border-2 border-accent rounded-lg p-[10px] text-[20px] bg-accent font-bold hover:bg-transparent'
                    >
                        Register
                    </button>

                    <p className=" text-secondary">
                        Already have an account? <Link to="/login" className="italic">sign in</Link>
                    </p>

                </div>
            </div>
        </div>
    )
}
