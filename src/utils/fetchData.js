const url = "http://localhost:3000/";

export const getEmp = async (setEmpData) => {
  try {
    const res = await fetch(`${url}employee`);
    const emp = await res.json();
    setEmpData(emp);
  } catch (err) {
    console.log(err);
  }
};

export const getAdmin = async (setAdminData) => {
  try {
    const res = await fetch(`${url}admin`);
    const admin = await res.json();
    setAdminData(admin);
  } catch (err) {
    console.log(err);
  }
};

export const setEmp = (payload) => {
  fetch(`${url}employee`, {
    method: "POST",
    body: JSON.stringify(payload),
  }).catch((err) => console.log(err));
};

export const setAdmin = (payload) => {
  fetch(`${url}admin`, {
    method: "POST",
    body: JSON.stringify(payload),
  }).catch((err) => console.log(err));
};
