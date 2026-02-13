import React from "react"; // Fixed: import from 'react'
import { useAuth } from "../../context/AuthContext";
import { registerUser } from "../../services/users";

const Register = () => {
  const [formData, setFormData] = React.useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    avatar: null,
    coverImage: null,
  });
  const { setError, error } = useAuth();

  const handleInputChange = (e) => {
    setError("");
    const { name, value, files } = e.target;
    if (name === "avatar") {
      setFormData((prevData) => ({ ...prevData, avatar: files[0] }));
    } else if (name === "coverImage") {
      setFormData((prevData) => ({ ...prevData, coverImage: files[0] }));
    } else {
      setFormData((prevData) => ({ ...prevData, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const response = await registerUser(formData);
      
      setError("");
      setFormData({
        fullName: "",
        username: "",
        email: "",
        password: "",
        avatar: null,
        coverImage: null,
      });
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Register
        </h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border rounded-lg"
          />
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border rounded-lg"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border rounded-lg"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border rounded-lg"
          />

          <div className="mt-4">
            <label
              htmlFor="avatar"
              className="block text-sm font-medium text-gray-700"
            >
              Avatar
            </label>
            <input
              type="file"
              name="avatar"
              accept="image/*"
              placeholder="Upload Avatar"
              onChange={handleInputChange}
              className="w-full"
            />
          </div>

          <div className="mt-4">
            <label
              htmlFor="coverImage"
              className="block text-sm font-medium text-gray-700"
            >
              Cover Image
            </label>
            <input
              type="file"
              name="coverImage"
              accept="image/*"
              id="coverImage"
              placeholder="Upload Cover Image"
              onChange={handleInputChange}
              className="w-full"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700"
          >
            Register
          </button>
        </form>
        {error && (
          <p className="mt-4 text-sm text-red-700 bg-red-50 border border-red-500 rounded-md p-3 text-center font-medium">
            {error}
          </p>
        )}
      </div>
    </div>
  );
};

export default Register;
