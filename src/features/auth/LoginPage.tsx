import { useNavigate } from "react-router-dom";
import { useLogin } from "./hooks";
import { useEffect, useState } from "react";

export default function LoginPage() {
  const navigate = useNavigate();
  const login = useLogin();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (login.isSuccess) {
      navigate("/todos");
    }
  }, [login.isSuccess, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    login.mutate({ email, password });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-950 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm flex flex-col gap-4 p-6 bg-slate-800/60 backdrop-blur-sm rounded-xl border border-blue-500/30 shadow-lg"
      >
        <h1 className="text-2xl font-bold text-blue-400 mb-2">Login</h1>

        <div className="space-y-3">
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 bg-slate-900/50 border border-blue-500/30 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500"
          />
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            type="password"
            placeholder="password"
            className="w-full px-4 py-3 bg-slate-900/50 border border-blue-500/30 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500"
          />
        </div>

        <button
          disabled={login.isPending}
          type="submit"
          className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg"
        >
          {login.isPending ? "Loading..." : "Login"}
        </button>
      </form>
    </div>
  );
}
