import { useParams } from "react-router-dom";
import courses from "../data/courses";

function CourseDetails() {
  const { id } = useParams();

  const course = courses.find(
    (course) => course.id === Number(id)
  );

  if (!course) {
    return <h2>Course not found</h2>;
  }

  return (
    <div className="course-details">
      <h1>{course.title}</h1>
      <p><strong>Instructor:</strong> {course.instructor}</p>
      <p><strong>Duration:</strong> {course.duration}</p>

      <p className="course-description">
        {course.description}
      </p>

      <button>Start Learning</button>
    </div>
  );
}

export default CourseDetails;
