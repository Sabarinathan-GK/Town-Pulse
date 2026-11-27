
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { setCredentials } from "../store/authSlice";
import api from "../services/api";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    setLoginData({
      ...loginData,
      [event.target.name]: event.target.value,
    });
  }

  // Login API integration
  async function handleLogin(event) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", loginData);

      const { user, token } = response.data;

      // Store user and JWT in Redux + localStorage
      dispatch(
        setCredentials({
          user,
          token,
        })
      );

      // Redirect after successful login
      const redirectPath = location.state?.from?.pathname || "/";

      navigate(redirectPath, { replace: true });

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600">

      <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl sm:p-8">

        <h2 className="text-3xl font-bold text-center text-gray-800">
          Welcome Back 👋
        </h2>

        <p className="text-center text-gray-500 mt-2">
          Login to continue
        </p>

        {error && (
          <p className="text-center text-red-500 mt-4">
            {error}
          </p>
        )}

        <form
          onSubmit={handleLogin}
          className="mt-8 space-y-5"
        >

          {/* Email */}
          <div>
            <label className="block mb-2 text-gray-700">
              Email
            </label>

            <input
              name="email"
              value={loginData.email}
              onChange={handleChange}
              type="email"
              required
              placeholder="Enter your email"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 text-gray-700">
              Password
            </label>

            <input
              name="password"
              value={loginData.password}
              onChange={handleChange}
              type="password"
              required
              placeholder="Enter password"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-sm">

            <label className="flex items-center gap-2">
              <input type="checkbox" />
              Remember Me
            </label>

            <a
              href="#"
              className="text-indigo-600 hover:underline"
            >
              Forgot Password?
            </a>

          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white py-3 rounded-lg transition"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="text-center mt-6 text-gray-600">
          Don't have an account?

          <Link
            to="/signup"
            className="text-indigo-600 font-semibold ml-1 hover:underline"
          >
            Sign Up
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;
