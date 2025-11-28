import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AddEmployee() {
    const navigate = useNavigate();

    const [employee, setEmployee] = useState({
        first_name: "",
        last_name: "",
        email: "",
        position: "",
        salary: "",
        date_of_joining: "",
        department: "",
    });

    const [profilePicture, setProfilePicture] = useState(null);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setEmployee({
            ...employee,
            [e.target.name]: e.target.value,
        });
    };

    const handleFileChange = (e) => {
        setProfilePicture(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const formData = new FormData();
            formData.append("first_name", employee.first_name);
            formData.append("last_name", employee.last_name);
            formData.append("email", employee.email);
            formData.append("position", employee.position);
            formData.append("salary", employee.salary);
            formData.append("date_of_joining", employee.date_of_joining);
            formData.append("department", employee.department);

            if (profilePicture) {
                formData.append("profile_picture", profilePicture);
            }

            await axios.post(
                "http://localhost:8081/api/v1/emp/employees",
                formData,
                {
                    headers: { "Content-Type": "multipart/form-data" },
                }
            );

            alert("Employee created successfully!");
            navigate("/employees");
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || "Error creating employee");
        }
    };

    return (
        <div style={styles.page}>
            <div style={styles.card}>
                <h1 style={styles.title}>Add Employee</h1>

                {error && <div style={styles.error}>{error}</div>}

                <form onSubmit={handleSubmit} style={styles.form}>
                    <label style={styles.label}>First Name</label>
                    <input
                        type="text"
                        name="first_name"
                        value={employee.first_name}
                        onChange={handleChange}
                        required
                        style={styles.input}
                    />

                    <label style={styles.label}>Last Name</label>
                    <input
                        type="text"
                        name="last_name"
                        value={employee.last_name}
                        onChange={handleChange}
                        required
                        style={styles.input}
                    />

                    <label style={styles.label}>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={employee.email}
                        onChange={handleChange}
                        required
                        style={styles.input}
                    />

                    <label style={styles.label}>Position</label>
                    <input
                        type="text"
                        name="position"
                        value={employee.position}
                        onChange={handleChange}
                        required
                        style={styles.input}
                    />

                    <label style={styles.label}>Department</label>
                    <input
                        type="text"
                        name="department"
                        value={employee.department}
                        onChange={handleChange}
                        required
                        style={styles.input}
                    />

                    <label style={styles.label}>Salary</label>
                    <input
                        type="number"
                        name="salary"
                        value={employee.salary}
                        onChange={handleChange}
                        required
                        style={styles.input}
                    />

                    <label style={styles.label}>Date of Joining</label>
                    <input
                        type="date"
                        name="date_of_joining"
                        value={employee.date_of_joining}
                        onChange={handleChange}
                        required
                        style={styles.input}
                    />

                    <label style={styles.label}>Profile Picture</label>
                    <input
                        type="file"
                        onChange={handleFileChange}
                        style={styles.input}
                    />

                    <button type="submit" style={styles.button}>
                        Add Employee
                    </button>
                </form>
            </div>
        </div>
    );
}

const styles = {
    page: {
        padding: "40px",
        display: "flex",
        justifyContent: "center",
        background: "#f6f7fb",
        minHeight: "100vh",
    },
    card: {
        width: "480px",
        background: "white",
        padding: "30px",
        borderRadius: "12px",
        boxShadow: "0px 4px 15px rgba(0,0,0,0.1)",
    },
    title: {
        textAlign: "center",
        marginBottom: "20px",
        fontSize: "26px",
        fontWeight: "600",
        color: "#222",
    },
    error: {
        background: "#ffdddd",
        color: "#a10000",
        padding: "10px",
        borderRadius: "6px",
        marginBottom: "15px",
        fontSize: "14px",
        border: "1px solid #ffb3b3",
        textAlign: "center",
    },
    form: {
        display: "flex",
        flexDirection: "column",
    },
    label: {
        fontWeight: "600",
        marginTop: "10px",
        marginBottom: "5px",
    },
    input: {
        padding: "10px",
        borderRadius: "6px",
        border: "1px solid #ccc",
        marginBottom: "10px",
        fontSize: "15px",
    },
    button: {
        background: "#007bff",
        color: "white",
        padding: "12px",
        borderRadius: "6px",
        border: "none",
        cursor: "pointer",
        fontWeight: "bold",
        fontSize: "16px",
        marginTop: "15px",
    },
};
