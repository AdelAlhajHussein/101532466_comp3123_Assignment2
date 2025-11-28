import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function EditEmployee() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [employee, setEmployee] = useState({
        first_name: "",
        last_name: "",
        email: "",
        position: "",
        salary: "",
        department: "",
        date_of_joining: "",
        profile_picture: "" // <-- NEW
    });

    const [newProfilePic, setNewProfilePic] = useState(null); // <-- NEW
    const [loading, setLoading] = useState(true);

    // LOAD EMPLOYEE DETAILS
    useEffect(() => {
        const fetchEmployee = async () => {
            try {
                const response = await axios.get(
                    `http://localhost:8081/api/v1/emp/employees/${id}`
                );

                const emp = response.data;

                setEmployee({
                    ...emp,
                    date_of_joining: emp.date_of_joining
                        ? emp.date_of_joining.substring(0, 10)
                        : ""
                });

                setLoading(false);
            } catch (err) {
                alert("Failed to load employee.");
                navigate("/employees");
            }
        };

        fetchEmployee();
    }, [id, navigate]);

    // UPDATE FIELD VALUES
    const handleChange = (e) => {
        setEmployee({ ...employee, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setNewProfilePic(e.target.files[0]); // <-- NEW
    };

    // SUBMIT UPDATE
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const formData = new FormData();

            formData.append("first_name", employee.first_name);
            formData.append("last_name", employee.last_name);
            formData.append("email", employee.email);
            formData.append("position", employee.position);
            formData.append("salary", employee.salary);
            formData.append("department", employee.department);
            formData.append("date_of_joining", employee.date_of_joining);

            // Only append new photo if user uploads one
            if (newProfilePic) {
                formData.append("profile_picture", newProfilePic);
            }

            await axios.put(
                `http://localhost:8081/api/v1/emp/employees/${id}`,
                formData,
                { headers: { "Content-Type": "multipart/form-data" } }
            );

            alert("Employee updated successfully!");
            navigate(`/employees/details/${id}`);

        } catch (err) {
            console.error(err);
            alert("Failed to update employee.");
        }
    };

    if (loading) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

    return (
        <div style={styles.container}>
            <h1>Edit Employee</h1>

            {/* SHOW CURRENT PROFILE PICTURE */}
            {employee.profile_picture && (
                <img
                    src={`http://localhost:8081/${employee.profile_picture}`}
                    alt="Profile"
                    style={{
                        width: "120px",
                        height: "120px",
                        borderRadius: "50%",
                        objectFit: "cover",
                        marginBottom: "20px",
                        border: "3px solid #007bff"
                    }}
                />
            )}

            <form style={styles.form} onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="first_name"
                    value={employee.first_name}
                    onChange={handleChange}
                    placeholder="First Name"
                    required
                />

                <input
                    type="text"
                    name="last_name"
                    value={employee.last_name}
                    onChange={handleChange}
                    placeholder="Last Name"
                    required
                />

                <input
                    type="email"
                    name="email"
                    value={employee.email}
                    onChange={handleChange}
                    placeholder="Email"
                    required
                />

                <input
                    type="text"
                    name="position"
                    value={employee.position}
                    onChange={handleChange}
                    placeholder="Position"
                    required
                />

                <input
                    type="number"
                    name="salary"
                    value={employee.salary}
                    onChange={handleChange}
                    placeholder="Salary"
                    required
                />

                <input
                    type="text"
                    name="department"
                    value={employee.department}
                    onChange={handleChange}
                    placeholder="Department"
                    required
                />

                <input
                    type="date"
                    name="date_of_joining"
                    value={employee.date_of_joining}
                    onChange={handleChange}
                    required
                />

                {/* NEW PROFILE PICTURE UPLOAD */}
                <label style={{ marginTop: "10px" }}>Change Profile Picture</label>
                <input
                    type="file"
                    onChange={handleFileChange}
                    className="form-control"
                />

                <button type="submit" style={styles.saveBtn}>
                    Save Changes
                </button>

                <button
                    type="button"
                    style={styles.cancelBtn}
                    onClick={() => navigate("/employees")}
                >
                    Cancel
                </button>
            </form>
        </div>
    );
}

const styles = {
    container: {
        padding: "40px",
        textAlign: "center"
    },
    form: {
        display: "flex",
        flexDirection: "column",
        width: "400px",
        margin: "0 auto",
        gap: "12px"
    },
    saveBtn: {
        background: "#007bff",
        padding: "10px",
        border: "none",
        color: "white",
        cursor: "pointer",
        borderRadius: "5px"
    },
    cancelBtn: {
        background: "gray",
        padding: "10px",
        border: "none",
        color: "white",
        cursor: "pointer",
        borderRadius: "5px"
    }
};
