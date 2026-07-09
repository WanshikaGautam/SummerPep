import { useState } from "react";

function Attendance() {
  const today = new Date().toISOString().split("T")[0];

  const [attendance, setAttendance] = useState({
    student: "",
    date: today,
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

    if (!attendance.status) {
      alert("Please select Present or Absent.");
      return;
    }

    setEntries([...entries, attendance]);

    alert("Attendance Saved");

    setAttendance({
      student: "",
      date: today,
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
          value={attendance.date}
          readOnly
          className="border p-2 w-full mb-4 bg-gray-100"
        />

        <div className="flex gap-3 mb-5">
          <button
            type="button"
            onClick={() =>
              setAttendance({ ...attendance, status: "Present" })
            }
            className={`w-1/2 p-2 rounded ${
              attendance.status === "Present"
                ? "bg-green-600 text-white"
                : "bg-gray-200"
            }`}
          >
            Present
          </button>

          <button
            type="button"
            onClick={() =>
              setAttendance({ ...attendance, status: "Absent" })
            }
            className={`w-1/2 p-2 rounded ${
              attendance.status === "Absent"
                ? "bg-red-600 text-white"
                : "bg-gray-200"
            }`}
          >
            Absent
          </button>
        </div>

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
                  <strong>Status:</strong>{" "}
                  <span
                    className={
                      entry.status === "Present"
                        ? "text-green-600 font-semibold"
                        : "text-red-600 font-semibold"
                    }
                  >
                    {entry.status}
                  </span>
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