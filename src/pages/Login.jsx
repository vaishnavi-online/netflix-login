import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [error, setError] = useState("");

    const handleLogin = async (e) => {

        e.preventDefault();

        if (!email || !password) {
            setError("Please fill all fields");
            return;
        }

        try {

            const response = await axios.post(
                "http://localhost:5000/login",
                {
                    email,
                    password,
                }
            );

            if (response.data.success) {
                navigate("/dashboard");
            }

        } catch (err) {
            setError("Invalid Email or Password");
        }
    };

    return (

        <div className="container">

            <form className="login-box" onSubmit={handleLogin}>

                <h1>NETFLIX</h1>

                <h2>Sign In</h2>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                />

                {error && <p>{error}</p>}

                <button type="submit">
                    Sign In
                </button>

            </form>

        </div>
    );
}

export default Login;