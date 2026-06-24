import { useContext, useEffect, useState } from "react";
import { AuthContext } from "./context/AuthContext";
import Login from "./components/Auth/Login";
import AdminDashboard from "./components/Dashboard/AdminDashboard.jsx";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard.jsx";

const App = () => {
  const { empData, adminData } = useContext(AuthContext);
  const [userRole, setUserRole] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null);

  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser");

    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser);
      setUserRole(userData.role);
      setLoggedInUserData(userData.data);
    }
  }, []);

  const handleLogin = (email, password) => {
    if (
      adminData &&
      adminData.find((adm) => adm.email === email && adm.password === password)
    ) {
      const admin = adminData.find(
        (admin) => admin.email === email && admin.password === password,
      );
      setUserRole("admin");
      setLoggedInUserData(admin);
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({ role: "admin", data: admin }),
      );
      console.log(admin);
    } else if (
      empData &&
      empData.find((emp) => emp.email === email && emp.password === password)
    ) {
      const employee = empData.find(
        (emp) => email === emp.email && emp.password === password,
      );
      setUserRole("employee");
      setLoggedInUserData(employee);
      console.log(employee);
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({ role: "employee", data: employee }),
      );
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <>
      {!userRole ? <Login handleLogin={handleLogin} /> : ""}
      {userRole == "admin" ? (
        <AdminDashboard setUserRole={setUserRole} data={loggedInUserData} />
      ) : (
        ""
      )}
      {userRole == "employee" ? (
        <EmployeeDashboard setUserRole={setUserRole} data={loggedInUserData} />
      ) : (
        ""
      )}
    </>
  );
};

export default App;
