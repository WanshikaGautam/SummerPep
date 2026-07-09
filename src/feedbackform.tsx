import { useState } from "react";

function Feedback() {
  const [data, setData] = useState({
    name: "",
    feedback: "",
  });

  const [entries, setEntries] = useState<
    { name: string; feedback: string }[]
  >([]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setEntries([...entries, data]);

    alert("Feedback Submitted");

    setData({
      name: "",
      feedback: "",
    });
  };

  const handleClear = () => {
    setEntries([]);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg p-8 rounded-xl w-96"
      >
        <h2 className="text-2xl font-bold mb-5">
          Feedback Form
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={data.name}
          onChange={handleChange}
          className="border p-2 w-full mb-3"
        />

        <textarea
          name="feedback"
          placeholder="Feedback"
          value={data.feedback}
          onChange={handleChange}
          className="border p-2 w-full mb-3"
        />

        <button className="bg-blue-500 text-white p-2 rounded w-full">
          Submit
        </button>

        <button
          type="button"
          onClick={handleClear}
          className="bg-red-500 text-white p-2 rounded w-full mt-3"
        >
          Clear
        </button>

        {entries.length > 0 && (
          <div className="mt-5">
            <h3 className="text-lg font-semibold mb-2">
              Submitted Entries
            </h3>

            {entries.map((entry, index) => (
              <div
                key={index}
                className="border rounded p-3 mb-2 bg-gray-50"
              >
                <p>
                  <strong>Name:</strong> {entry.name}
                </p>
                <p>
                  <strong>Feedback:</strong> {entry.feedback}
                </p>
              </div>
            ))}
          </div>
        )}
      </form>
    </div>
  );
}

export default Feedback;