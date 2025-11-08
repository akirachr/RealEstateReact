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
import { useListRealEstateOwners } from '../hook/useListRealEstateOwners.ts';
import { Pagination } from '../../../component/Pagination.tsx';
import { TableCellStyle } from '../../../style/style.js';

const headerCells = [
    { label: 'ID', width: '10%' },
    { label: '名前', width: '20%' },
    { label: '住所', width: '30%' },
    { label: '電話番号', width: '20%' },
    { label: 'メールアドレス', width: '20%' },
];

export const ListRealEstateOwnersTable = () => {
    const [searchParams, setSearchParams] = useSearchParams();  // setSearchParams: SetURLSearchParams
    const currentPage = parseInt(searchParams.get('page') || '1', 10);

    const {
        data: realEstateOwnerPage,
        isLoading: isRealEstateOwnerListLoading,
        isError: isRealEstateOwnerListError,
    } = useListRealEstateOwners(currentPage);
    const realEstateOwners = realEstateOwnerPage?.realEstateOwners ?? [];
    const totalPages = realEstateOwnerPage?.totalPages ?? 0;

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

    if (isRealEstateOwnerListLoading) {
        return <p>読み込み中...</p>;
    }

    if (isRealEstateOwnerListError) {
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
                        {realEstateOwners.map((realEstateOwner, index) => (
                            <TableRow
                                key={realEstateOwner.id}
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
                                    {realEstateOwner.id}
                                </TableCell>
                                <TableCell sx={TableCellStyle}>
                                    {realEstateOwner.name}
                                </TableCell>
                                <TableCell sx={TableCellStyle}>
                                    {realEstateOwner.address}
                                </TableCell>
                                <TableCell sx={TableCellStyle}>
                                    {realEstateOwner.phoneNumber}
                                </TableCell>
                                <TableCell sx={TableCellStyle}>
                                    {realEstateOwner.emailAddress}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};
