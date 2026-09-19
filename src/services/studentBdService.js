import axios from 'axios';

const backendUrl = 'http://localhost:8080';

export const getStudents = async () => {
  const response = await axios.get(`${backendUrl}/students`);
  return response.data;
};

export const createStudent = async (studentData) => {
  const response = await axios.post(`${backendUrl}/students`, studentData);
  return response.data;
};

export const updateStudent = async (id, studentData) => {
  const response = await axios.put(`${backendUrl}/students/${id}`, studentData);
  return response.data;
};

export const deleteStudent = async (id) => {
  const response = await axios.delete(`${backendUrl}/students/${id}`);
  return response.data;
};