import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import EmployeeList from "./pages/EmployeeList";
import AddEmployee from "./pages/AddEmployee";
import EditEmployee from "./pages/EditEmployee";
import EmployeeDetails from "./pages/EmployeeDetails";
import NotFound from "./pages/NotFound";

// Components
import Navbar from "./components/Navbar";

function App() {
    return (
        <Router>
            {/* Navbar always visible */}
            <Navbar />

            {/* Routes */}
            <Routes>
                {/* Auth pages */}
                <Route path="/" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                {/* Main pages */}
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/employees" element={<EmployeeList />} />
                <Route path="/employees/add" element={<AddEmployee />} />
                <Route path="/employees/edit/:id" element={<EditEmployee />} />
                <Route path="/employees/:id" element={<EmployeeDetails />} />
                <Route path="/employees/details/:id" element={<EmployeeDetails />} />

                {/* Not found */}
                <Route path="*" element={<NotFound />} />
            </Routes>
        </Router>
    );
}

export default App;
