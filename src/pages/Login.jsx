import { useState } from "react";
import { useNavigate, Link } from "react-router-dom"; 
const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
          }
      );

      const data = await response.json();

     if (data.token) {
  localStorage.setItem("token", data.token);
  localStorage.setItem("user", JSON.stringify(data.user));

  alert("Login Successful");

  if (data.user.role === "admin") {
    navigate("/admin/dashboard");
  } else {
    navigate("/dashboard/home");
  }
} else {
  alert(data.message);
}
    } catch (error) {
      console.error(error);
      alert("Login Failed");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 bg-white shadow-lg rounded-xl p-8">
      <h2 className="text-3xl font-bold text-center text-green-700 mb-6">
        Login
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />
<div className="text-right mt-2">
  <Link
    to="/forgot-password"
    className="text-green-700 hover:underline"
  >
    Forgot Password?
  </Link>
</div>
        <button
          className="w-full bg-green-700 text-white py-3 rounded-lg hover:bg-green-800"
        >
          Login
        </button>

        <p className="text-center">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-green-700 font-semibold"
          >
            Register
          </Link>
      
        </p>

      </form>
    </div>
    
  );
  
};

export default Login;