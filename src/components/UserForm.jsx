import { useState, useEffect } from "react";

const UserForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  const [submittedData, setSubmittedData] = useState(null);

  // 🔹 Load data from localStorage on first render
  useEffect(() => {
    const savedData = localStorage.getItem("userData");

    if (savedData) {
      setSubmittedData(JSON.parse(savedData));
    }
  }, []);

  // 🔹 Save to localStorage whenever submittedData changes
  useEffect(() => {
    if (submittedData) {
      localStorage.setItem("userData", JSON.stringify(submittedData));
    }
  }, [submittedData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email) {
      alert("Please fill all fields!");
      return;
    }

    setSubmittedData(formData);

    // reset form
    setFormData({ name: "", email: "" });
  };

  return (
    <div className="p-4 border rounded-xl shadow-md mt-4">
      <h2 className="text-xl font-bold mb-2">User Form</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          name="name"
          placeholder="Enter name"
          value={formData.name}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Submit
        </button>
      </form>

      {submittedData && (
        <div className="mt-4 bg-gray-100 p-3 rounded">
          <h3 className="font-semibold">Saved Data (Persistent):</h3>
          <p>Name: {submittedData.name}</p>
          <p>Email: {submittedData.email}</p>

          {/* 🔹 Clear storage button */}
          <button
            onClick={() => {
              localStorage.removeItem("userData");
              setSubmittedData(null);
            }}
            className="mt-2 px-3 py-1 bg-red-500 text-white rounded"
          >
            Clear Data
          </button>
        </div>
      )}
    </div>
  );
};

export default UserForm;