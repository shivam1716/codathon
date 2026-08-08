import { useEffect, useState } from "react";
import StudentContext from "./StudentContext";

import studentData from "../data/student";
import challengesData from "../data/challenges";

const StudentProvider = ({ children }) => {
  const [student, setStudent] = useState(() => {
    const saved = localStorage.getItem("student");

    return saved
      ? JSON.parse(saved)
      : studentData;
  });

  const [submissions, setSubmissions] = useState(() => {
    const saved = localStorage.getItem("submissions");

    return saved
      ? JSON.parse(saved)
      : [];
  });

  const [challenges] = useState(challengesData);

  useEffect(() => {
    localStorage.setItem(
      "student",
      JSON.stringify(student)
    );
  }, [student]);

  useEffect(() => {
    localStorage.setItem(
      "submissions",
      JSON.stringify(submissions)
    );
  }, [submissions]);

  return (
    <StudentContext.Provider
      value={{
        student,
        setStudent,
        challenges,
        submissions,
        setSubmissions,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};

export default StudentProvider;