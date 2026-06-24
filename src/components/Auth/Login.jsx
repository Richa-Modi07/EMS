import { useState } from "react";

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    handleLogin(email, password);
    setEmail("");
    setPassword("");
  };
  return (
    <div className="flex flex-col h-screen w-screen items-center md:py-25 pt-15">
      <h1 className="text-emerald-600 text-4xl mb-6 font-semibold">LOGIN</h1>
      <div className="border-2 rounded-xl border-emerald-600 p-15 md:p-20">
        <form
          className="flex flex-col items-center gap-y-4"
          onSubmit={submitHandler}
        >
          <input
            name="email"
            type="email"
            className="outline-none border-2 border-emerald-600 text-lg py-2 px-6 rounded-full placeholder:text-gray-400"
            required
            placeholder="Enter your email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
          <input
            name="password"
            type="password"
            className="outline-none border-2 border-emerald-600 text-lg py-2 px-6 rounded-full placeholder:text-gray-400"
            required
            placeholder="Enter password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            // minLength={8}
          />
          <button
            type="submit"
            className="text-white hover:bg-emerald-700 font-semibold
             bg-emerald-600 text-lg py-2 px-8 w-full rounded-full"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
