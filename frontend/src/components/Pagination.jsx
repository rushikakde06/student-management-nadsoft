import React from 'react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    // Hide pagination if only one page
    if (totalPages <= 1) return null;

    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    // Dynamic button styling based on state
    const buttonClass = (isActive, isDisabled) => {
        let baseClass = "px-3 py-2 mx-0.5 rounded-lg font-medium transition-colors text-xs";
        
        if (isDisabled) return baseClass + " text-gray-400 bg-gray-100 cursor-not-allowed";
        if (isActive) return baseClass + " bg-green-600 text-white";
        return baseClass + " bg-white border border-gray-300 text-gray-700 hover:bg-green-50";
    };

    return (
        <nav className="flex flex-wrap justify-center gap-1">
            <button
                onClick={() => onPageChange(1)}
                disabled={currentPage === 1}
                className={buttonClass(false, currentPage === 1)}
            >
                First
            </button>

            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={buttonClass(false, currentPage === 1)}
            >
                Previous
            </button>

            {pages.map((page) => (
                <button
                    key={page}
                    onClick={() => onPageChange(page)}
                    className={buttonClass(currentPage === page, false)}
                >
                    {page}
                </button>
            ))}

            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={buttonClass(false, currentPage === totalPages)}
            >
                Next
            </button>

            <button
                onClick={() => onPageChange(totalPages)}
                disabled={currentPage === totalPages}
                className={buttonClass(false, currentPage === totalPages)}
            >
                Last
            </button>
        </nav>
    );
};

export default Pagination;
