import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api.js";
import toast from "react-hot-toast";

export default function Login(){
    const [ email, setEmail ] = useState("");
    const [ password, setPassword ] = useState("");
    const navigate = useNavigate();

    const handleLogin = async() => {
        try {
            
            const res = await api.post("/auth/login", {
                email,
                password,
            });
    
            localStorage.setItem("token", res.data.token);

            navigate("/dashboard");
        } catch (error) {
            toast.error("Invalid credentials");
        }
    }

    return(
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-base-2900 to-base-300">
            <div className="card w-96 bg-base-100 shadow-xl p-8 border border-base-300">
                <h1 className="text-3xl font-bold text-center text-primary mb-2">BuildFlow</h1>
                <p className="mb-6 text-sm text-center opacity-70 text-base-400">Manage construction operations efficiently</p>
                <input type="email" placeholder="Email" className="input input-bordered mb-3" onChange={(e)=> setEmail(e.target.value)} />
                <input type="password" placeholder="Password" className="input input-bordered mb-3" onChange={(e)=> setPassword(e.target.value)} />
                <button className="btn btn-primary  w-full" onClick={()=> handleLogin()}>Login</button>
            </div>
        </div>
    );
}