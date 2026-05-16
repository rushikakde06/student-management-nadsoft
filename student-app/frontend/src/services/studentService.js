import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL;
const BASE_URL = `${API_BASE_URL}/api/students`;

// Fetch paginated students with search
export const getAllStudents = async (page = 1, limit = 5, search = '') => {
    const response = await axios.get(BASE_URL, { params: { page, limit, search } });
    return response.data;
};

// Fetch single student with marks
export const getStudentById = async (id) => {
    const response = await axios.get(`${BASE_URL}/${id}`);
    return response.data;
};

// Create new student
export const createStudent = async (studentData) => {
    const response = await axios.post(BASE_URL, studentData);
    return response.data;
};

// Update student information
export const updateStudent = async (id, studentData) => {
    const response = await axios.put(`${BASE_URL}/${id}`, studentData);
    return response.data;
};

// Delete student
export const deleteStudent = async (id) => {
    const response = await axios.delete(`${BASE_URL}/${id}`);
    return response.data;
};
