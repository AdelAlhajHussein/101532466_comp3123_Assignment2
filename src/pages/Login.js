import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(
                "http://localhost:8081/api/v1/user/login",
                form
            );

            const token = res.data.token;
            localStorage.setItem("token", token);

            alert("Login successful!");

            navigate("/dashboard"); // redirect after login
        } catch (err) {
            const errorMsg =
                err.response?.data?.message ||
                err.response?.data?.errors?.[0]?.msg ||
                "Unknown error";

            alert("Login failed: " + errorMsg);

        }
    };

    return (
        <div style={{ width: "400px", margin: "40px auto" }}>
            <h2>Login</h2>

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: "15px" }}>
                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        style={{ width: "100%", padding: "8px" }}
                    />
                </div>

                <div style={{ marginBottom: "15px" }}>
                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        required
                        style={{ width: "100%", padding: "8px" }}
                    />
                </div>

                <button type="submit" style={{ padding: "10px 20px" }}>
                    Login
                </button>
            </form>

            <p style={{ marginTop: "15px" }}>
                Don't have an account? <a href="/signup">Signup</a>
            </p>
        </div>
    );
}
