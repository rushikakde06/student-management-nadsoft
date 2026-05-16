import React from 'react';
import StudentsPage from './pages/StudentsPage';

function App() {
    return (
        <div className="h-screen w-screen flex flex-col bg-gray-50 overflow-hidden">
            {/* Fixed header - does not scroll */}
            <nav className="bg-gradient-to-r from-green-600 to-green-700 shadow-lg flex-shrink-0">
                <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex flex-col">
                            <span className="text-white font-bold text-2xl">
                                🎓 Student Management System
                            </span>
                            <span className="text-green-100 text-sm">
                                Nadsoft Machine Test
                            </span>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main content - scrollable only inside */}
            <div className="flex-1 overflow-hidden">
                <StudentsPage />
            </div>
        </div>
    );
}

export default App;
