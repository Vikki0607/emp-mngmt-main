import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Register() {
  const [name, setName] = useState("")
  const [employeeId, setEmployeeId] = useState("")
  const [department, setDepartment] = useState("")
  const [designation, setDesignation] = useState("")
  const [salary, setSalary] = useState("")
  const [joiningDate, setJoiningDate] = useState("")
  const [error, setError] = useState("")

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!name || !employeeId || !department || !designation || !salary || !joiningDate) {
    setError("All fields are required");
    return;
  }

  if (salary <= 0) {
    setError("Salary must be greater than 0");
    return;
  }

  setError("");

  const employeeData = {
    name,
    employeeId,
    department,
    designation,
    salary: Number(salary),
    joiningDate
  };

  try {
    const response = await fetch("http://localhost:3001/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(employeeData)
    });

    if (!response.ok) {
      throw new Error("Failed to register employee");
    }

    alert("Employee Registered Successfully");
    navigate("/users");

  } catch (err) {
    setError("Something went wrong while saving data");
    console.error(err);
  }
};


  return (
    <div>
      <h2>Employee Registration</h2>

      <form onSubmit={handleSubmit}>
        <label>Employee Name:</label><br />
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        /><br /><br />

        <label>Employee ID:</label><br />
        <input
          type="text"
          value={employeeId}
          onChange={(e) => setEmployeeId(e.target.value)}
        /><br /><br />

        <label>Department:</label><br />
        <input
          type="text"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        /><br /><br />

        <label>Designation:</label><br />
        <input
          type="text"
          value={designation}
          onChange={(e) => setDesignation(e.target.value)}
        /><br /><br />

        <label>Salary:</label><br />
        <input
          type="number"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        /><br /><br />

        <label>Joining Date:</label><br />
        <input
          type="date"
          value={joiningDate}
          onChange={(e) => setJoiningDate(e.target.value)}
        /><br /><br />

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit">Register Employee</button>
      </form>
    </div>
  )
}

export default Register

