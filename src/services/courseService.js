import { supabase } from "./supabase";

export const getCourses = async () => {
  const { data, error } = await supabase
    .from('courses')
    .select('*');

  if (error) {
    throw new Error(error.message);
  }
  return data;
};

export const createCourse = async (course) => {
  const { data, error } = await supabase
    .from('courses')
    .insert([course])
    .select();

  if (error) {
    throw new Error(error.message);
  }
  return data;
};