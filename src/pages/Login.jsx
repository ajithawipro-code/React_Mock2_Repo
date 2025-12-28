import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { useState, useEffect } from "react";
import { useContext } from "react";


function Login(){

    const {login} = useContext(AuthContext);
    const navigate=useNavigate();

    const [email,setEmail]=useState("");
    const [password,setPassword] = useState("");

    const handleLogin=()=>{
      

        if(email.trim() && password.trim())
        {
        login(email,password);
        navigate("/admin");
        }
        else{
            alert ("Wrong email or password");
        }
    }



    return (

     <div>
        <h2>Welcome to Login Page</h2>
        <input type="email" placeholder="Enter email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <input type="password" placeholder="Enter password" value={password} onChange={(e)=>setPassword(e.target.value)} />

        <button onClick={handleLogin}>Login</button>
     </div>

    )


}
export default Login;