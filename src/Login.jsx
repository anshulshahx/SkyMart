import { useState } from "react";

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">
      <div className="w-full max-w-sm bg-zinc-900/60 border border-zinc-800 rounded-2xl p-8 shadow-xl">
        <p className="text-rose-400 text-xs font-semibold tracking-wide mb-2">
          ACCOUNT ACCESS
        </p>
        <h1 className="text-white text-2xl font-bold mb-1">Welcome back</h1>
        <p className="text-zinc-400 text-sm mb-6">
          Sign in to continue to your account.
        </p>

        <div className="space-y-4">
          <div>
            <label className="block text-zinc-300 text-sm mb-1">Name</label>
            <input
              type="text"
              placeholder="Your name"
              className="w-full bg-zinc-800/60 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
          </div>

          <div>
            <label className="block text-zinc-300 text-sm mb-1">
              Email address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full bg-zinc-800/60 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-zinc-300 text-sm">Password</label>
              <button className="text-rose-400 text-xs font-medium hover:text-rose-300">
                Show
              </button>
            </div>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full bg-zinc-800/60 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
          </div>

          <button className="w-full bg-rose-500 hover:bg-rose-600 transition-colors text-white font-semibold py-2.5 rounded-lg mt-2">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}
