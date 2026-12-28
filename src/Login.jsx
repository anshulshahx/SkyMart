import React, { useState } from "react";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [userInput, setUserInput] = useState({
    name: "",
    email: "",
    password: "",
  });

  const formHandling = (e) => {
    let { name, value } = e.target;
    setUserInput({ ...userInput, [name]: value });
  };

  console.log(userInput);

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm bg-[#1b1117]/90 border border-white/10 rounded-xl p-6 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
        <p className="text-rose-400 text-[10px] font-semibold tracking-wider mb-2">
          ACCOUNT ACCESS
        </p>

        <h1 className="text-white text-2xl font-medium mb-1">Welcome back</h1>

        <p className="text-zinc-400 text-xs mb-6">
          Sign in to continue to your account.
        </p>

        <div className="space-y-4">
          <div>
            <label className="block text-zinc-300 text-xs font-medium mb-2">
              Name
            </label>

            <input
              onChange={formHandling}
              name="name"
              type="text"
              placeholder="Your name"
              className="w-full bg-[#100c10] border border-zinc-800 rounded-lg px-3 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-rose-500 focus:border-rose-500 transition"
            />
          </div>

          <div>
            <label className="block text-zinc-300 text-xs font-medium mb-2">
              Email address
            </label>

            <input
              name="email"
              onChange={formHandling}
              type="email"
              placeholder="you@example.com"
              className="w-full bg-[#100c10] border border-zinc-800 rounded-lg px-3 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-rose-500 focus:border-rose-500 transition"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-zinc-300 text-xs font-medium">
                Password
              </label>

              <button
                type="button"
                onClick={() => {
                  setShowPassword((prev) => !prev);
                }}
                className="text-rose-400 text-[10px] font-medium hover:text-rose-300"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <input
              onChange={formHandling}
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              className="w-full bg-[#100c10] border border-zinc-800 rounded-lg px-3 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-rose-500 focus:border-rose-500 transition"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-rose-500 hover:bg-rose-600 transition-colors text-white text-xs font-semibold py-2.5 rounded-lg mt-2 shadow-[0_4px_15px_rgba(244,63,94,0.15)]"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
