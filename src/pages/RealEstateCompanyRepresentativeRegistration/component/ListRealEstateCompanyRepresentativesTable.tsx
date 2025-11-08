import React from 'react';
import { useSearchParams } from 'react-router-dom';
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Box,
} from '@mui/material';
import { useListRealEstateCompanyRepresentatives } from '../hook/useListRealEstateCompanyRepresentatives.ts';
import { Pagination } from '../../../component/Pagination.tsx';
import { TableCellStyle } from '../../../style/style.js';

const headerCells = [
    { label: 'ID', width: '10%' },
    { label: '名前', width: '30%' },
    { label: '部署', width: '30%' },
    { label: 'メールアドレス', width: '30%' },
];

export const ListRealEstateCompanyRepresentativesTable = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const currentPage = parseInt(searchParams.get('page') || '1', 10);

    const {
        data: realEstateCompanyRepresentativePage,
        isLoading: isRealEstateCompanyRepresentativeListLoading,
        isError: isRealEstateCompanyRepresentativeListError,
    } = useListRealEstateCompanyRepresentatives(currentPage);
    const realEstateCompanyRepresentatives =
        realEstateCompanyRepresentativePage?.realEstateCompanyRepresentatives ??
        [];
    const totalPages = realEstateCompanyRepresentativePage?.totalPages ?? 0;

    const onPageChange = (newPage: number) => {
        if (newPage > 0 && newPage <= totalPages) {
            setSearchParams({ page: newPage.toString() });
        }
    };

    const onPageInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const pageNumber = e.target.valueAsNumber;
        if (!isNaN(pageNumber) && pageNumber > 0 && pageNumber <= totalPages) {
            setSearchParams({ page: pageNumber.toString() });
        }
    };

    if (isRealEstateCompanyRepresentativeListLoading) {
        return <p>読み込み中...</p>;
    }

    if (isRealEstateCompanyRepresentativeListError) {
        return <p>データ取得に失敗しました。</p>;
    }

    return (
        <Box
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            <Box sx={{ flexShrink: 0, mb: 1 }}>
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={onPageChange}
                    onPageInputChange={onPageInputChange}
                />
            </Box>
            <TableContainer
                component={Box}
                sx={{
                    width: '100%',
                    flexGrow: 1,
                    overflowY: 'auto',
                    minHeight: 0,
                    px: 0.5,
                }}
            >
                <Table
                    sx={{ minWidth: 650, tableLayout: 'fixed' }}
                    aria-label="custom styled table"
                >
                    <TableHead>
                        <TableRow>
                            {headerCells.map((headCell) => (
                                <TableCell
                                    key={headCell.label}
                                    sx={{
                                        width: headCell.width,
                                        fontWeight: 'normal',
                                        color: '#000',
                                        textAlign: 'left',
                                        backgroundColor: '#E8ECF0',
                                        borderRadius: '2px',
                                        fontFamily: 'Meiryo',
                                        fontSize: '14px',
                                        height: '25px',
                                        paddingTop: 0,
                                        paddingBottom: 0,
                                    }}
                                >
                                    {headCell.label}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {realEstateCompanyRepresentatives.map(
                            (realEstateCompanyRepresentative, index) => (
                                <TableRow
                                    key={realEstateCompanyRepresentative.id}
                                    sx={{
                                        '&:nth-of-type(even)': {
                                            backgroundColor: '#F7F7F7',
                                        },
                                        '&:nth-of-type(odd)': {
                                            backgroundColor: '#FCFCFC',
                                        },
                                    }}
                                >
                                    <TableCell
                                        component="th"
                                        scope="row"
                                        sx={TableCellStyle}
                                    >
                                        {realEstateCompanyRepresentative.id}
                                    </TableCell>
                                    <TableCell sx={TableCellStyle}>
                                        {realEstateCompanyRepresentative.name}
                                    </TableCell>
                                    <TableCell sx={TableCellStyle}>
                                        {realEstateCompanyRepresentative.sector}
                                    </TableCell>
                                    <TableCell sx={TableCellStyle}>
                                        {realEstateCompanyRepresentative.emailAddress}
                                    </TableCell>
                                </TableRow>
                            )
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};
