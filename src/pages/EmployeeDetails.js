import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function EmployeeDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [employee, setEmployee] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // LOAD EMPLOYEE DETAILS
    useEffect(() => {
        const fetchEmployeeDetails = async () => {
            try {
                const response = await axios.get(
                    `http://localhost:8081/api/v1/emp/employees/${id}`
                );
                setEmployee(response.data);
            } catch (err) {
                setError("Failed to load employee details.");
            } finally {
                setLoading(false);
            }
        };

        fetchEmployeeDetails();
    }, [id]);

    // DELETE EMPLOYEE
    const handleDelete = async () => {
        const confirmed = window.confirm("Are you sure you want to delete this employee?");
        if (!confirmed) return;

        try {
            await axios.delete(
                `http://localhost:8081/api/v1/emp/employees?eid=${id}`
            );

            alert("Employee deleted successfully!");
            navigate("/employees");
        } catch (err) {
            alert("Failed to delete employee.");
        }
    };

    // LOADING & ERROR HANDLING
    if (loading) {
        return <h2 style={{ textAlign: "center" }}>Loading employee details...</h2>;
    }

    if (error) {
        return (
            <h2 style={{ textAlign: "center", color: "red" }}>
                {error}
            </h2>
        );
    }
    const picUrl = employee?.profile_picture
        ? `http://localhost:8081/${employee.profile_picture}`
        : "https://via.placeholder.com/150";
    return (
        <div style={styles.container}>
            <h1 style={styles.title}>Employee Details</h1>

            {/* PROFILE PICTURE */}
            <div style={{ textAlign: "center", marginBottom: "20px" }}>
                <img
                    src={
                        employee.profile_picture
                            ? `http://localhost:8081/${employee.profile_picture}`
                            : "https://via.placeholder.com/150"
                    }
                    alt="Profile"
                    style={styles.profilePic}
                />
            </div>

            {/* DETAILS CARD */}
            <div style={styles.card}>
                <p><strong>First Name:</strong> {employee.first_name}</p>
                <p><strong>Last Name:</strong> {employee.last_name}</p>
                <p><strong>Email:</strong> {employee.email}</p>
                <p><strong>Position:</strong> {employee.position}</p>
                <p><strong>Salary:</strong> ${employee.salary}</p>
                <p><strong>Department:</strong> {employee.department}</p>
                <p>
                    <strong>Date of Joining:</strong>{" "}
                    {new Date(employee.date_of_joining).toLocaleDateString()}
                </p>

                {/* BUTTONS */}
                <div style={styles.buttonGroup}>
                    <button
                        onClick={() => navigate(`/employees/edit/${id}`)}
                        style={{ ...styles.button, background: "#007bff" }}
                    >
                        Edit Employee
                    </button>

                    <button
                        onClick={handleDelete}
                        style={{ ...styles.button, background: "red" }}
                    >
                        Delete Employee
                    </button>

                    <button
                        onClick={() => navigate("/employees")}
                        style={{ ...styles.button, background: "gray" }}
                    >
                        Back to List
                    </button>
                </div>
            </div>
        </div>
    );
}

const styles = {
    container: {
        padding: "40px",
        textAlign: "center"
    },
    title: {
        marginBottom: "20px"
    },
    profilePic: {
        width: "150px",
        height: "150px",
        borderRadius: "50%",
        objectFit: "cover",
        border: "4px solid #007bff",
        boxShadow: "0px 4px 12px rgba(0,0,0,0.2)"
    },
    card: {
        width: "450px",
        margin: "0 auto",
        background: "#ffffff",
        padding: "25px",
        borderRadius: "10px",
        fontSize: "18px",
        boxShadow: "0px 3px 12px rgba(0,0,0,0.1)",
        textAlign: "left"
    },
    buttonGroup: {
        marginTop: "25px",
        display: "flex",
        justifyContent: "space-between"
    },
    button: {
        padding: "10px 20px",
        color: "#fff",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        fontSize: "15px"
    }
};
