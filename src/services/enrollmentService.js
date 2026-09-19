import { supabase } from './supabase';

export const getEnrollments = async () => {
  const { data, error } = await supabase
    .from('enrollments') // Asegúrate de que así se llame tu tabla en Supabase
    .select('*, estudiantes(*), cursos(*)'); // Trae la matrícula y sus relaciones si las tienes unidas por foreign keys

  if (error) {
    throw new Error(error.message);
  }
  return data;
};