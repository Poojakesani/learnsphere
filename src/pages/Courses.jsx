import { useState } from "react";
import CourseCard from "../components/CourseCard";
import courses from "../data/courses";

function Courses() {
  // 🔍 Search state
  const [search, setSearch] = useState("");

  // 🎯 Level filter state
  const [level, setLevel] = useState("All");

  return (
    <div style={{ padding: "40px" }}>
      <h1>All Courses</h1>

      {/* 🔍 Search Input */}
      <input
        type="text"
        placeholder="Search courses..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          margin: "20px 0",
          display: "block"
        }}
      />

      {/* 🎯 Level Dropdown */}
      <select
        value={level}
        onChange={(e) => setLevel(e.target.value)}
        style={{
          padding: "10px",
          marginBottom: "20px"
        }}
      >
        <option value="All">All Levels</option>
        <option value="Beginner">Beginner</option>
        <option value="Intermediate">Intermediate</option>
        <option value="Advanced">Advanced</option>
      </select>

      {/* 📚 Course Cards */}
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {courses
          .filter((course) =>
            course.title.toLowerCase().includes(search.toLowerCase())
          )
          .filter((course) =>
            level === "All" ? true : course.level === level
          )
          .map((course) => (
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
  );
}

export default Courses;
