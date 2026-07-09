import Card from "./Card";

function Home() {
  return (
    <div className="min-h-screen bg-gray-100">

      <div className="py-10">
        <h1 className="text-4xl text-center font-bold">
          Welcome 
        </h1>
      </div>

      <div className="grid md:grid-cols-3 gap-8 px-10">

        <Card
          title="Feedback Form"
          route="/feedbackform"
        />

        <Card
          title="Enrollment Form"
          route="/enrollment"
        />

        <Card
          title="Attendance Form"
          route="/attendance"
        />

      </div>

    </div>
  );
}

export default Home;