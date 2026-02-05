import CourseCard from "../components/CourseCard";
import courses from "../data/courses";

function Home() {
  return (
    <div className="home">
      <div className="hero">
        <h1>Learn Skills. Grow Together.</h1>
        <p>
          Join our learning community and improve your skills with
          high-quality courses.
        </p>
        <button>Explore Courses</button>
      </div>

      <div className="courses-section">
        <h2>Popular Courses</h2>

        <div className="courses-list">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              id={course.id}
              title={course.title}
              instructor={course.instructor}
              duration={course.duration}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
