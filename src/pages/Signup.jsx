import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const Signup = () => {

  const navigate = useNavigate();

  const [userdata, setUserdata] = useState({
    fullname: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");


  function hasNameChange(event) {
    setUserdata({
      ...userdata,
      fullname: event.target.value
    });
  }


  function hasEmailChange(event) {
    setUserdata({
      ...userdata,
      email: event.target.value
    });
  }


  function hasPasswordChange(event) {
    setUserdata({
      ...userdata,
      password: event.target.value
    });
  }


  function hasConfirmPasswordChange(event) {
    setUserdata({
      ...userdata,
      confirmPassword: event.target.value
    });
  }


  function handleSignup(event) {

    event.preventDefault();

    setError("");

    // Validation
    if (
      !userdata.fullname ||
      !userdata.email ||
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


    // Don't store confirmPassword
    const user = {
      fullname: userdata.fullname,
      email: userdata.email,
      password: userdata.password
    };


    // Store user in localStorage
    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );


    // User is not logged in just because they signed up
    localStorage.setItem(
      "isUserLogin",
      "false"
    );


    // Go to login
    navigate("/login");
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
              value={userdata.fullname}
              onChange={hasNameChange}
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
              value={userdata.email}
              onChange={hasEmailChange}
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
              value={userdata.password}
              onChange={hasPasswordChange}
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
              value={userdata.confirmPassword}
              onChange={hasConfirmPasswordChange}
              type="password"
              placeholder="Confirm password"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-purple-500 outline-none"
            />

          </div>


          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg transition"
          >
            Create Account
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