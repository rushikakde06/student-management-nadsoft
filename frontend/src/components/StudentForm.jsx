import React, { useState, useEffect } from 'react';

const StudentForm = ({ show, onClose, onSubmit, editData }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        age: '',
        marks: [{ subject: '', score: '' }],
    });

    // Populate form with student data on edit mode
    useEffect(() => {
        if (editData) {
            setFormData({
                name: editData.name || '',
                email: editData.email || '',
                age: editData.age || '',
                marks: editData.marks?.length > 0 ? editData.marks : [{ subject: '', score: '' }],
            });
        } else {
            setFormData({ name: '', email: '', age: '', marks: [{ subject: '', score: '' }] });
        }
    }, [editData, show]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Update individual mark field
    const handleMarkChange = (index, field, value) => {
        const updatedMarks = [...formData.marks];
        updatedMarks[index] = { ...updatedMarks[index], [field]: value };
        setFormData({ ...formData, marks: updatedMarks });
    };

    // Add new mark row
    const addMarkRow = () => {
        setFormData({
            ...formData,
            marks: [...formData.marks, { subject: '', score: '' }],
        });
    };

    // Remove mark row if more than one exists
    const removeMarkRow = (index) => {
        if (formData.marks.length === 1) return;
        const updatedMarks = formData.marks.filter((_, i) => i !== index);
        setFormData({ ...formData, marks: updatedMarks });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const cleanedMarks = formData.marks.filter((m) => m.subject.trim() !== '' && m.score !== '');
        onSubmit({ ...formData, marks: cleanedMarks });
    };

    if (!show) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                
                <div className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-4 flex justify-between items-center sticky top-0">
                    <h2 className="text-xl font-bold">
                        {editData ? '✏️ Edit Student' : '➕ Add New Student'}
                    </h2>
                    <button
                        onClick={onClose}
                        className="text-white hover:bg-green-800 rounded-full w-8 h-8 flex items-center justify-center"
                    >
                        ✕
                    </button>
                </div>

                <div className="p-6">
                    <form onSubmit={handleSubmit} id="studentForm" className="space-y-5">
                        
                        <div>
                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                                Name *
                            </label>
                            <input
                                type="text"
                                name="name"
                                className="input-field"
                                placeholder="Enter name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                                Email *
                            </label>
                            <input
                                type="email"
                                name="email"
                                className="input-field"
                                placeholder="Enter email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                                Age *
                            </label>
                            <input
                                type="number"
                                name="age"
                                className="input-field"
                                placeholder="Enter age"
                                value={formData.age}
                                onChange={handleChange}
                                min="1"
                                max="100"
                                required
                            />
                        </div>

                        <div className="border-t pt-5">
                            <label className="block text-sm font-semibold text-gray-900 mb-3">
                                📚 Marks (Optional)
                            </label>
                            <div className="space-y-3">
                                {formData.marks.map((mark, index) => (
                                    <div key={index} className="flex gap-2 items-end">
                                        <div className="flex-1">
                                            <input
                                                type="text"
                                                className="input-field"
                                                placeholder="Subject"
                                                value={mark.subject}
                                                onChange={(e) => handleMarkChange(index, 'subject', e.target.value)}
                                            />
                                        </div>
                                        <div className="w-24">
                                            <input
                                                type="number"
                                                className="input-field"
                                                placeholder="Score"
                                                value={mark.score}
                                                min="0"
                                                max="100"
                                                onChange={(e) => handleMarkChange(index, 'score', e.target.value)}
                                            />
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => removeMarkRow(index)}
                                            disabled={formData.marks.length === 1}
                                            className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 disabled:opacity-50"
                                        >
                                            ✕
                                        </button>
                                    </div>
                                ))}
                            </div>

                            <button
                                type="button"
                                onClick={addMarkRow}
                                className="mt-3 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-sm"
                            >
                                + Add Subject
                            </button>
                        </div>

                    </form>
                </div>

                <div className="bg-gray-50 border-t border-gray-200 px-6 py-4 flex justify-end gap-3 sticky bottom-0">
                    <button 
                        type="button" 
                        onClick={onClose}
                        className="btn-secondary"
                    >
                        Cancel
                    </button>
                    <button 
                        type="submit" 
                        form="studentForm" 
                        className="btn-primary"
                    >
                        {editData ? '💾 Update' : '✅ Create'}
                    </button>
                </div>

            </div>
        </div>
    );
};

export default StudentForm;
