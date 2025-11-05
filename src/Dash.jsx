import React from 'react'
import { useNavigate } from "react-router-dom";

export default function Dash() {
    const navigate = useNavigate()
    const save = JSON.parse(sessionStorage.getItem("user"))

    const logout = () => {
        sessionStorage.removeItem("logged");
        navigate("/");
    };
    return (
        <div>
            <h1>welcome {save.name}</h1>
            <button onClick={logout}>Logout</button>
        </div>
    )
}
