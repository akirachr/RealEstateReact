import React from 'react';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    onPageInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const Pagination: React.FC<PaginationProps> = ({
    currentPage,
    totalPages,
    onPageChange,
    onPageInputChange,
}) => {
    const displayPage = totalPages > 0 ? currentPage : 0;

    return (
        <div
            style={{
                display: 'flex',
                justifyContent: 'flex-end',
                alignItems: 'center',
                paddingRight: '1.5%',
            }}
        >
            <button
                onClick={() => onPageChange(1)}
                disabled={displayPage <= 1 || totalPages === 0}
            >
                ◀◀
            </button>
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={displayPage <= 1 || totalPages === 0}
            >
                ◀
            </button>

            <div style={{ margin: '18px 18px', color:'#000000', font:'Meiryo' }}>
                ページ
                <input
                    type="number"
                    value={displayPage}
                    onChange={onPageInputChange}
                    min="1"
                    max={totalPages}
                    disabled={totalPages === 0}
                    style={{
                        width: '60px',
                        textAlign: 'center',
                        margin: '0 10px',
                    }}
                />
                / {totalPages}
            </div>
            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage >= totalPages || totalPages === 0}
            >
                ▶
            </button>
            <button
                onClick={() => onPageChange(totalPages)}
                disabled={currentPage >= totalPages || totalPages === 0}
            >
                ▶▶
            </button>
        </div>
    );
};
