import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";

export default function Reg() {

    const navigate = useNavigate()
    const [name, setname] = useState("")
    const [pass, setpass] = useState("")
    const [email, setemail] = useState("")

    const reg = () => {
        if (!name || !email || !pass) {
            alert("enter all")
        }
        const user = { name, pass, email }
        sessionStorage.setItem("user", JSON.stringify(user))
        alert("reg sucess")
        navigate("/")
    }
    return (
        <div className="flex justify-center items-center h-screen">
            <div className="w-fit grid grid-cols-1">

                <label>Name</label>
                <input value={name} onChange={(e) => setname(e.target.value)} className='p-2 border m-2' type="text" placeholder="name" />
                <label>email</label>
                <input type="text" placeholder="name" value={email} onChange={(e) => setemail(e.target.value)} className='p-2 border m-2' />
                <label>Password</label>
                <input type="text" placeholder="name" value={pass} onChange={(e) => setpass(e.target.value)} className='p-2 border m-2' />
                <button onClick={reg} className='p-2 border m-2 bg-blue-400 text-white rounded-lg' >Register</button>
                <h1>Already have acc? </h1>
                <button onClick={() => navigate("/")}>Login</button>
            </div>
        </div>
    )
}
