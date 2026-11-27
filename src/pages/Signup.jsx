
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../services/api";

const Signup = () => {
  const navigate = useNavigate();

  const [userdata, setUserdata] = useState({
    fullname: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setUserdata((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSignup(event) {
    event.preventDefault();

    setError("");

    const fullName = userdata.fullname.trim();
    const email = userdata.email.trim().toLowerCase();

    // Validation
    if (
      !fullName ||
      !email ||
      !userdata.password ||
      !userdata.confirmPassword
    ) {
      setError("Please fill all the fields");
      return;
    }

    if (userdata.password !== userdata.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (userdata.password.length < 8) {
      setError("Password must contain at least 8 characters");
      return;
    }

    try {
      setLoading(true);

      // Register user through backend API
      const response = await api.post("/auth/register", {
        fullName,
        email,
        password: userdata.password,
      });

      if (response.data.success) {
        // Registration successful, redirect to login
        navigate("/login", {
          state: {
            message: "Registration successful! Please login.",
          },
        });
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-pink-500 to-purple-600">

      <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl sm:p-8">

        <h2 className="text-3xl font-bold text-center text-gray-800">
          Create Account 🚀
        </h2>

        <p className="text-center text-gray-500 mt-2">
          Register to get started
        </p>

        {error && (
          <p className="mt-4 text-center text-red-500">
            {error}
          </p>
        )}

        <form
          onSubmit={handleSignup}
          className="mt-8 space-y-5"
        >

          {/* Full Name */}
          <div>
            <label className="block mb-2 text-gray-700">
              Full Name
            </label>

            <input
              name="fullname"
              value={userdata.fullname}
              onChange={handleChange}
              type="text"
              placeholder="John Doe"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-purple-500 outline-none"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 text-gray-700">
              Email
            </label>

            <input
              name="email"
              value={userdata.email}
              onChange={handleChange}
              type="email"
              placeholder="Enter email"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-purple-500 outline-none"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 text-gray-700">
              Password
            </label>

            <input
              name="password"
              value={userdata.password}
              onChange={handleChange}
              type="password"
              placeholder="Enter password"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-purple-500 outline-none"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block mb-2 text-gray-700">
              Confirm Password
            </label>

            <input
              name="confirmPassword"
              value={userdata.confirmPassword}
              onChange={handleChange}
              type="password"
              placeholder="Confirm password"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-purple-500 outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 disabled:cursor-not-allowed text-white py-3 rounded-lg transition"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>

        <p className="text-center mt-6 text-gray-600">
          Already have an account?

          <Link
            to="/login"
            className="text-purple-600 font-semibold ml-1 hover:underline"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Signup;
