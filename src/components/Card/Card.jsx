import "./Card.css";

function Card({ fullName, age, job }) {
  return (
    <div className="card">
      <div>fullName: {fullName}</div>
      <div>age: {age}</div>
      <div>job: {job}</div>
    </div>
  );
}

export default Card;
