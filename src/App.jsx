import Card from "./components/Card/Card";
import "./App.css";
function App() {
  const people = [
    { fullName: "hosein eskandari", age: 22, job: "teacher", gender: "man" },
    { fullName: "zahra asghari", age: 17, job: "student", gender: "woman" },
    {
      fullName: "mohammad mahdi jerban",
      age: 11,
      job: "student",
      gender: "man",
    },
    { fullName: "fatemeh asghari", age: 17, job: "student", gender: "woman" },
    { fullName: "arshia zahedi", age: 17, job: "student", gender: "man" },
    { fullName: "marzie zarei", age: 17, job: "student", gender: "woman" },
    {
      fullName: "mohammad amin eshaghi",
      age: 16,
      job: "student",
      gender: "man",
    },
    { fullName: "reyhane ahmadi", age: 17, job: "student", gender: "woman" },
    { fullName: "ilya ghasemi", age: 14, job: "student", gender: "man" },
  ];
  return (
    <div className="card-list">
      {people.map((people) => {
        return (
          <Card
            fullName={people.fullName}
            age={people.age}
            job={people.job}
            gender={people.gender}
            key={people.fullName}
          />
        );
      })}
    </div>
  );
}

export default App;
