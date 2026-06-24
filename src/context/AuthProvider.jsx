import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { getAdmin, getEmp } from "../utils/fetchData";

const AuthProvider = ({ children }) => {
  const [empData, setEmpData] = useState([]);
  const [adminData, setAdminData] = useState([]);

  useEffect(() => {
    getAdmin(setAdminData);
    getEmp(setEmpData);
  }, []);

  return (
    <div>
      <AuthContext.Provider value={{ empData, adminData, setEmpData }}>
        {children}
      </AuthContext.Provider>
    </div>
  );
};

export default AuthProvider;
