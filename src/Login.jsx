import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [name, setname] = useState("");
    const [pass, setpass] = useState("")
    const navigate = useNavigate()
    const log = () => {
        const save = JSON.parse(sessionStorage.getItem("user"))
        if (!save) {
            alert("no reg")
        }
        if (name == save.email && pass == save.pass) {
            sessionStorage.setItem("logged", "true")
            navigate("/dashboard")
        }
        else {
            alert("user data wrong")
        }
    }
    return (
        <div className="flex justify-center items-center h-screen">
            <div className="w-fit grid grid-cols-1">

                <label>email</label>
                <input value={name} onChange={(e) => setname(e.target.value)} className='p-2 border m-2' type="text" placeholder="name" />
                <label>Password</label>
                <input type="text" placeholder="name" value={pass} onChange={(e) => setpass(e.target.value)} className='p-2 border m-2' />
                <button onClick={log} className='p-2 border m-2 bg-blue-400 text-white rounded-lg' >Register</button>
                <h1>Dont have acc? </h1>
                <button onClick={() => navigate("/register")}>Register</button>
            </div>
        </div>
    )
}
