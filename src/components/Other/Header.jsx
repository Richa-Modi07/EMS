const Header = ({ setUserRole, data }) => {
  const logOutUser = () => {
    localStorage.setItem("loggedInUser", "");
    setUserRole("");
  };

  return (
    <div className="flex items-end justify-between">
      <h1 className="text-2xl font-semibold">
        Hello <br />{" "}
        <span className="text-3xl font-semibold">{data.firstName} 👋</span>
      </h1>
      <button
        onClick={logOutUser}
        className="bg-red-600 text-base font-semibold text-white px-5 py-2 rounded-lg cursor-pointer hover:bg-red-500"
      >
        Log Out
      </button>
    </div>
  );
};

export default Header;
