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