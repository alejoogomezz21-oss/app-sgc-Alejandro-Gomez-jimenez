import { supabase } from "./supabase";
export const getStudents = async () => {
    const { data, error } = await supabase
    .from('students')
    .select('*')
    if (error) {
        throw new Error(error.message);
    }   
    return data;
};
export const createStudent = async (student) => {
  const { data, error } = await supabase
    .from('students')
    .insert([student])
    .select();

  if (error) {
    throw new Error(error.message);
  }
  return data;
};
