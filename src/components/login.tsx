import React from "react";

const Login: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-extrabold text-center text-[color:var(--color-slate-900)]">
          Client Login
        </h1>
        <p className="mt-3 text-center text-[color:var(--color-slate-500)]">
          Access your credit repair dashboard
        </p>

        <form className="mt-8 space-y-5">
          <div>
            <label className="block text-sm font-medium text-[color:var(--color-slate-700)]">
              Email Address
            </label>
            <input
              type="email"
              placeholder="your@email.com"
              className="mt-2 w-full p-3 border rounded-md border-[color:var(--color-gray-200)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-gray-300)]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[color:var(--color-slate-700)]">
              Password
            </label>
            <input
              type="password"
              placeholder="• • • • • • •"
              className="mt-2 w-full p-3 border rounded-md border-[color:var(--color-gray-200)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-gray-300)]"
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="inline-flex items-center gap-2 text-[color:var(--color-slate-700)]">
              <input type="checkbox" className="w-4 h-4" />
              Remember me
            </label>
            <a href="#" className="text-[#1E3A8A] hover:underline">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            className="w-full mt-2 py-3 rounded-md text-white font-semibold bg-[#1E3A8A] hover:bg-[#163468] shadow-sm"
          >
            Login to Dashboard
          </button>

          <p className="text-center text-sm text-[color:var(--color-slate-600)] mt-4">
            Don't have an account?{" "}
            <a href="#" className="text-[#1E3A8A] underline">
              contact support now
            </a>
          </p>

          <p className="text-center text-sm text-[color:var(--color-slate-500)] mt-2">
            <a href="#" className="hover:underline">
              ← Back to Home
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
