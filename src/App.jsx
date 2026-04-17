import Card from "./components/Card/Card";

function App() {
  const people = [
    { fullName: "hosein eskandari", age: 22, job: "teacher" },
    { fullName: "mohammad mahdi jerban", age: 11, job: "student" },
    { fullName: "arshia zahedi", age: 17, job: "student" },
    { fullName: "mohammad amin eshaghi", age: 16, job: "student" },
    { fullName: "ilya", age: 14, job: "student" },
  ];
  return (
    <div>
      <h1>wellcome to our site</h1>
      {people.map((people) => {
        <Card fullName={people.fullName} age={people.age} job={people.job} />;
      })}
    </div>
  );
}

export default App;
