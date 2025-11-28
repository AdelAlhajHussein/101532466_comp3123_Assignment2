import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./EmployeeList.css"; // <-- Add this line

export default function EmployeeList() {
    const [employees, setEmployees] = useState([]);
    const [department, setDepartment] = useState("");
    const [position, setPosition] = useState("");

    const navigate = useNavigate();

    const fetchEmployees = async () => {
        try {
            const response = await axios.get(
                "http://localhost:8081/api/v1/emp/employees",
                {
                    params: {
                        department: department || undefined,
                        position: position || undefined,
                    }
                }
            );
            setEmployees(response.data);
        } catch (error) {
            console.error("Error fetching employees:", error);
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    const handleSearch = () => {
        fetchEmployees();
    };

    const handleDelete = async (id) => {
        if (!window.confirm("❗ Are you sure you want to delete this employee?")) return;

        try {
            await axios.delete(`http://localhost:8081/api/v1/emp/employees?eid=${id}`);
            fetchEmployees();
        } catch (error) {
            console.error("Error deleting employee:", error);
        }
    };

    return (
        <div className="employee-container">
            <h1 className="title">Employee List</h1>

            {/* Search Section */}
            <div className="search-bar">
                <input
                    type="text"
                    placeholder="Search by Department"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Search by Position"
                    value={position}
                    onChange={(e) => setPosition(e.target.value)}
                />

                <button onClick={handleSearch} className="search-btn">Search</button>
            </div>

            {/* Table */}
            <table className="styled-table">
                <thead>
                <tr>
                    <th>First</th>
                    <th>Last</th>
                    <th>Email</th>
                    <th>Position</th>
                    <th>Salary</th>
                    <th>Department</th>
                    <th>Actions</th>
                </tr>
                </thead>

                <tbody>
                {employees.map((emp) => (
                    <tr key={emp.employee_id}>
                        <td>{emp.first_name}</td>
                        <td>{emp.last_name}</td>
                        <td>{emp.email}</td>
                        <td>{emp.position}</td>
                        <td>${emp.salary}</td>
                        <td>{emp.department}</td>

                        <td className="action-buttons">
                            <button
                                onClick={() => navigate(`/employees/details/${emp.employee_id}`)}
                                className="btn details-btn"
                            >
                                Details
                            </button>

                            <button
                                onClick={() => navigate(`/employees/edit/${emp.employee_id}`)}
                                className="btn edit-btn"
                            >
                                Edit
                            </button>

                            <button
                                onClick={() => handleDelete(emp.employee_id)}
                                className="btn delete-btn"
                            >
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}
