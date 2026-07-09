import { useState } from "react";

function Enrollment() {
const API_URL="https://662203b327fcd16fa6c87950.mockapi.io/api/v1/feedback";

  const [form, setForm] = useState({
    id: "",
    student: "",
    course: "",
    email: "",
  });

  const handle = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    alert("Enrollment Successful");

    setForm({
      id: "",
      student: "",
      course: "",
      email: "",
    });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={submit}
        className="bg-white shadow-lg p-8 rounded-xl w-96"
      >
        <h1 className="text-2xl font-italic mb-5">
          Enrollment Form
        </h1>

        <input
          name="id"
          value={form.id}
          onChange={handle}
          placeholder="id"
          className="border p-2 w-full mb-3"
        />

        <input
          name="student"
          value={form.student}
          onChange={handle}
          placeholder="Student Name"
          className="border p-2 w-full mb-3"
        />

        <input
          name="course"
          value={form.course}
          onChange={handle}
          placeholder="Course"
          className="border p-2 w-full mb-3"
        />

        <input
          name="email"
          value={form.email}
          onChange={handle}
          placeholder="email"
          className="border p-2 w-full mb-3"
        />

        <button className="bg-blue-500 text-white w-full p-2 rounded">
          Enroll
        </button>
      </form>
    </div>
  );
}

export default Enrollment;