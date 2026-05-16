import React, { useState, useEffect, useCallback } from 'react';
import Swal from 'sweetalert2';
import StudentForm from '../components/StudentForm';
import Pagination from '../components/Pagination';
import { getAllStudents, getStudentById, createStudent, updateStudent, deleteStudent } from '../services/studentService';

const StudentsPage = () => {
    // State management for students list and pagination
    const [students, setStudents] = useState([]);
    const [pagination, setPagination] = useState({});
    const [currentPage, setCurrentPage] = useState(1);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [editData, setEditData] = useState(null);
    const LIMIT = 5;

    // Fetch students with pagination and search
    const fetchStudents = useCallback(async () => {
        setLoading(true);
        try {
            const result = await getAllStudents(currentPage, LIMIT, search);
            setStudents(result.data);
            setPagination(result.pagination);
        } catch (error) {
            Swal.fire('Error', 'Failed to load students', 'error');
        } finally {
            setLoading(false);
        }
    }, [currentPage, search]);

    useEffect(() => {
        fetchStudents();
    }, [fetchStudents]);

    // Reset page on search
    const handleSearchChange = (e) => {
        setSearch(e.target.value);
        setCurrentPage(1);
    };

    // Open form for new student
    const handleAddNew = () => {
        setEditData(null);
        setShowModal(true);
    };

    // Load student data for editing
    const handleEdit = async (id) => {
        try {
            const result = await getStudentById(id);
            setEditData(result.data);
            setShowModal(true);
        } catch {
            Swal.fire('Error', 'Could not load student', 'error');
        }
    };

    const handleFormSubmit = async (formData) => {
        try {
            if (editData) {
                await updateStudent(editData.id, formData);
                Swal.fire('Success', 'Student updated', 'success');
            } else {
                await createStudent(formData);
                Swal.fire('Success', 'Student created', 'success');
            }
            setShowModal(false);
            fetchStudents();
        } catch (error) {
            Swal.fire('Error', error.response?.data?.message || 'Failed', 'error');
        }
    };

    const handleDelete = async (id, name) => {
        const result = await Swal.fire({
            title: 'Are you sure?',
            text: `Remove "${name}"?`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete it',
        });

        if (result.isConfirmed) {
            try {
                await deleteStudent(id);
                Swal.fire('Deleted', `${name} removed`, 'success');
                fetchStudents();
            } catch {
                Swal.fire('Error', 'Delete failed', 'error');
            }
        }
    };

    return (
        <div className="h-full w-full flex flex-col overflow-hidden">
            <div className="flex-1 flex flex-col overflow-hidden p-6 gap-4">
                
                <div className="flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">All Members</h2>
                        <p className="text-sm text-gray-600">Total: {pagination.total || 0} records</p>
                    </div>
                    <button onClick={handleAddNew} className="btn-primary">+ Add New Member</button>
                </div>

                <div className="card p-4">
                    <div className="flex gap-3 items-center">
                        <input
                            type="text"
                            className="input-field flex-1"
                            placeholder="Search..."
                            value={search}
                            onChange={handleSearchChange}
                        />
                        <span className="text-xs text-gray-600 whitespace-nowrap">Page {pagination.page}/{pagination.totalPages || 1}</span>
                    </div>
                </div>

                <div className="card flex-1 flex flex-col overflow-hidden">
                    <div className="overflow-y-auto flex-1">
                        {loading ? (
                            <div className="flex justify-center items-center h-full">
                                <div className="text-center">
                                    <div className="animate-spin w-10 h-10 border-4 border-green-200 border-t-green-600 rounded-full mx-auto mb-2"></div>
                                    <p className="text-gray-600 text-sm">Loading...</p>
                                </div>
                            </div>
                        ) : (
                            <table className="w-full text-sm">
                                <thead className="bg-gray-900 text-white sticky top-0">
                                    <tr>
                                        <th className="px-4 py-2 text-left">Id</th>
                                        <th className="px-4 py-2 text-left">Member Name</th>
                                        <th className="px-4 py-2 text-left">member Email</th>
                                        <th className="px-4 py-2 text-left">Age</th>
                                        <th className="px-4 py-2 text-center">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {students.length === 0 ? (
                                        <tr>
                                            <td colSpan="5" className="px-4 py-8 text-center text-gray-500 text-sm">No members found</td>
                                        </tr>
                                    ) : (
                                        students.map((student, i) => (
                                            <tr key={student.id} className="hover:bg-gray-50">
                                                <td className="px-4 py-3 text-gray-600">{(currentPage - 1) * LIMIT + i + 1}</td>
                                                <td className="px-4 py-3 font-medium text-gray-900">{student.name}</td>
                                                <td className="px-4 py-3 text-gray-600">{student.email}</td>
                                                <td className="px-4 py-3 text-gray-600">{student.age}</td>
                                                <td className="px-4 py-3 text-center">
                                                    <button
                                                        onClick={() => handleEdit(student.id)}
                                                        className="btn-small bg-blue-100 text-blue-600 hover:bg-blue-200 mr-2"
                                                    >
                                                        ✏️
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(student.id, student.name)}
                                                        className="btn-small bg-red-100 text-red-600 hover:bg-red-200"
                                                    >
                                                        🗑️
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        )}
                    </div>

                    {!loading && students.length > 0 && (
                        <div className="border-t bg-gray-50 px-4 py-3 flex justify-between items-center flex-shrink-0">
                            <span className="text-xs text-gray-600">Showing {students.length} of {pagination.total}</span>
                            <Pagination
                                currentPage={currentPage}
                                totalPages={pagination.totalPages || 1}
                                onPageChange={setCurrentPage}
                            />
                        </div>
                    )}
                </div>
            </div>

            <StudentForm
                show={showModal}
                onClose={() => setShowModal(false)}
                onSubmit={handleFormSubmit}
                editData={editData}
            />
        </div>
    );
};

export default StudentsPage;
