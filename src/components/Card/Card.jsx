import "./Card.css";

function Card({ fullName, age, job, gender }) {
  return (
    <div className={`card ${gender == "man" ? "man" : "woman"}`}>
      <div>full name: {fullName}</div>
      <div>age: {age}</div>
      <div>job: {job}</div>
    </div>
  );
}

export default Card;
