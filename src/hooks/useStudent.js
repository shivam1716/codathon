import { useContext } from "react";
import StudentContext from "../context/StudentContext";

const useStudent = () => {
  return useContext(StudentContext);
};

export default useStudent;