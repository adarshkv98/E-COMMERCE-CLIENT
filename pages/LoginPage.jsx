import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:3000/api/users/login",
        { email, password }
      );

      // save token & user
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <section className="min-h-screen w-full flex items-center justify-center
                        bg-gradient-to-b from-gray-200 via-gray-100 to-gray-300
                        px-4 relative overflow-hidden">

      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')] opacity-10"></div>

      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 animate-fade-in">

        <h1 className="text-4xl font-extrabold text-center mb-2
                       text-transparent bg-clip-text
                       bg-gradient-to-r from-orange-400 to-orange-600">
          Login
        </h1>

        <p className="text-center text-gray-600 mb-8">
          Discover, reserve, and enjoy your favorite books
        </p>

        {error && (
          <p className="text-red-500 text-center mb-4 text-sm">{error}</p>
        )}

        <form className="space-y-6" onSubmit={handleLogin}>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-300
                         focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-300
                         focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-full font-semibold text-white
                       bg-orange-500 hover:bg-orange-600">
            Login
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Don’t have an account?
          <Link to="/signup" className="ml-1 text-orange-500 font-semibold">
            Sign up
          </Link>
        </p>
      </div>
    </section>
  );
}
