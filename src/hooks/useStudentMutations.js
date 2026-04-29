import { useMutation, useQueryClient } from "@tanstack/react-query";
import {addStudentApi,updateStudentApi,deleteStudentApi,} from "../services/studentService";

export const useStudentMutations = () => {
  const queryClient = useQueryClient();
  const addMutation = useMutation({
    mutationFn: addStudentApi,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["students"] }),
  });

  const updateMutation = useMutation({
    mutationFn: updateStudentApi,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["students"] }),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteStudentApi,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["students"] }),
  });

  return { addMutation, updateMutation, deleteMutation };
};