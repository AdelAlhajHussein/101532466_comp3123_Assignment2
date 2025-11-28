import React from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
    const navigate = useNavigate();

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>Dashboard</h1>

            <div style={styles.buttonContainer}>
                <button style={styles.button} onClick={() => navigate("/employees/add")}>
                    ➕ Add Employee
                </button>

                <button style={styles.button} onClick={() => navigate("/employees")}>
                    📋 View Employees
                </button>
            </div>
        </div>
    );
}

// Inline styles for clean layout
const styles = {
    container: {
        textAlign: "center",
        padding: "40px"
    },
    title: {
        fontSize: "40px",
        marginBottom: "40px"
    },
    buttonContainer: {
        display: "flex",
        justifyContent: "center",
        gap: "20px"
    },
    button: {
        padding: "12px 25px",
        fontSize: "18px",
        borderRadius: "8px",
        border: "none",
        cursor: "pointer",
        backgroundColor: "#4CAF50",
        color: "white",
        transition: "0.2s",
    }
};
