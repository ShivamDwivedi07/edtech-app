import { useEffect, useState } from "react";
import supabase from "../supabaseClient";

function Courses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetchCourses();
  }, []);

  async function fetchCourses() {
    try {
      const { data, error } = await supabase.from("courses").select("*");

      console.log("DATA:", data);
      console.log("ERROR:", error);

      if (data) setCourses(data);
    } catch (err) {
      console.log("Catch Error:", err);
    }
  }

  return (
    <div>
      <h2>Courses</h2>

      {courses.length === 0 && <p>No courses found</p>}

      {courses.map((course) => (
        <div key={course.id}>
          <h3>{course.title}</h3>
          <p>{course.description}</p>

          <video width="400" controls>
            <source src={course.video_url} type="video/mp4" />
          </video>
        </div>
      ))}
    </div>
  );
}

export default Courses;
