import { useQuery } from "@tanstack/react-query";
import { getStudentsApi } from "../services/studentService";

export const useStudentsQuery = () => {
  return useQuery({
    queryKey: ["students"],
    queryFn: getStudentsApi,
  });
};