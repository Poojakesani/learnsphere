import { Link } from "react-router-dom";

function CourseCard({ title, instructor, duration, id }) {
  return (
    <div className="course-card">
      <h3>{title}</h3>
      <p>Instructor: {instructor}</p>
      <p>Duration: {duration}</p>

      <Link to={`/courses/${id}`}>
        <button>View Course</button>
      </Link>
    </div>
  );
}

export default CourseCard;
