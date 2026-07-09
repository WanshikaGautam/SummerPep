import { useState } from "react";

function Enrollment() {
  const [form, setForm] = useState({
    id: "",
    student: "",
    course: "",
    email: "",
  });

  const [entries, setEntries] = useState<
    {
      id: string;
      student: string;
      course: string;
      email: string;
    }[]
  >([]);

  const handle = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    setEntries([...entries, form]);

    alert("Enrollment Successful");

    setForm({
      id: "",
      student: "",
      course: "",
      email: "",
    });
  };

  const handleClear = () => {
    setEntries([]);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={submit}
        className="bg-white shadow-lg p-8 rounded-xl w-96"
      >
        <h1 className="text-2xl italic mb-5">
          Enrollment Form
        </h1>

        <input
          name="id"
          value={form.id}
          onChange={handle}
          placeholder="ID"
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
          placeholder="Email"
          className="border p-2 w-full mb-3"
        />

        <button className="bg-blue-500 text-white w-full p-2 rounded">
          Enroll
        </button>

        <button
          type="button"
          onClick={handleClear}
          className="bg-red-500 text-white w-full p-2 rounded mt-3"
        >
          Clear
        </button>

        {entries.length > 0 && (
          <div className="mt-5">
            <h2 className="text-lg font-semibold mb-2">
              Enrolled Students
            </h2>

            {entries.map((entry, index) => (
              <div
                key={index}
                className="border rounded p-3 mb-2 bg-gray-50"
              >
                <p>
                  <strong>ID:</strong> {entry.id}
                </p>
                <p>
                  <strong>Name:</strong> {entry.student}
                </p>
                <p>
                  <strong>Course:</strong> {entry.course}
                </p>
                <p>
                  <strong>Email:</strong> {entry.email}
                </p>
              </div>
            ))}
          </div>
        )}
      </form>
    </div>
  );
}

export default Enrollment;