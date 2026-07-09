import { useState } from "react";

function Attendance() {
  const [attendance, setAttendance] = useState({
    student: "",
    date: "",
    status: "",
  });

  const [entries, setEntries] = useState<
    {
      student: string;
      date: string;
      status: string;
    }[]
  >([]);

  const handle = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAttendance({ ...attendance, [e.target.name]: e.target.value });
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    setEntries([...entries, attendance]);

    alert("Attendance Saved");

    setAttendance({
      student: "",
      date: "",
      status: "",
    });
  };

  const handleClear = () => {
    setEntries([]);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={submit}
        className="bg-white p-8 rounded-xl shadow-lg w-96"
      >
        <h1 className="text-2xl font-bold mb-5">
          Attendance Form
        </h1>

        <input
          name="student"
          value={attendance.student}
          onChange={handle}
          placeholder="Student Name"
          className="border p-2 w-full mb-3"
        />

        <input
          name="date"
          type="date"
          value={attendance.date}
          onChange={handle}
          className="border p-2 w-full mb-3"
        />

        <input
          name="status"
          value={attendance.status}
          onChange={handle}
          placeholder="Present / Absent"
          className="border p-2 w-full mb-5"
        />

        <button className="bg-purple-600 text-white w-full p-2 rounded">
          Submit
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
              Attendance Records
            </h2>

            {entries.map((entry, index) => (
              <div
                key={index}
                className="border rounded p-3 mb-2 bg-gray-50"
              >
                <p>
                  <strong>Student:</strong> {entry.student}
                </p>
                <p>
                  <strong>Date:</strong> {entry.date}
                </p>
                <p>
                  <strong>Status:</strong> {entry.status}
                </p>
              </div>
            ))}
          </div>
        )}
      </form>
    </div>
  );
}

export default Attendance;