import React from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
    InputLabel,
    TextField,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    AccordionActions,
    Typography,
    Button,
    Box,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useListMonthlyStatements } from '../hook/useListMonthlyStatements.ts';
import { Pagination } from '../../../component/Pagination.tsx';
import {
    InputLabelStyle,
    TextFieldStyle,
    ButtonStyle,
} from '../../../style/style.js';

export const ListMonthlyStatementsTable = () => {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const realEstateId = searchParams.get('realEstateId') ?? '';
    const realEstateName = searchParams.get('realEstateName') ?? '';
    const realEstateOwnerName = searchParams.get('realEstateOwnerName') ?? '';
    const currentPage = parseInt(searchParams.get('page') || '1', 10);

    const goToModification = (id: number) =>
        navigate(
            `/realestatebusiness/monthlystatement/modification/${id}?realEstateId=${encodeURIComponent(realEstateId)}&realEstateName=${encodeURIComponent(realEstateName)}&realEstateOwnerName=${encodeURIComponent(realEstateOwnerName)}`
        );

    const goToDeletion = (id: number) =>
        navigate(
            `/realestatebusiness/monthlystatement/deletion/${id}?realEstateId=${encodeURIComponent(realEstateId)}&realEstateName=${encodeURIComponent(realEstateName)}&realEstateOwnerName=${encodeURIComponent(realEstateOwnerName)}`
        );

    const {
        data: monthlyStatementPage,
        isLoading: isMonthlyReportListLoading,
        isError: isMonthlyReportListError,
    } = useListMonthlyStatements(currentPage);
    const monthlyStatements = monthlyStatementPage?.monthlyStatements ?? [];
    const totalPages = monthlyStatementPage?.totalPages ?? 0;

    const onPageChange = (newPage: number) => {
        if (newPage > 0 && newPage <= totalPages) {
            setSearchParams({
                page: newPage.toString(),
                realEstateId: realEstateId,
                realEstateName: realEstateName,
                realEstateOwnerName: realEstateOwnerName,
            });
        }
    };

    const onPageInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const pageNumber = e.target.valueAsNumber;
        if (!isNaN(pageNumber) && pageNumber > 0 && pageNumber <= totalPages) {
            setSearchParams({
                page: pageNumber.toString(),
                realEstateId: realEstateId,
                realEstateName: realEstateName,
                realEstateOwnerName: realEstateOwnerName,
            });
        }
    };

    if (isMonthlyReportListLoading) {
        return <p>読み込み中...</p>;
    }

    if (isMonthlyReportListError) {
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

            {monthlyStatements.map((monthlyStatement) => (
                <Accordion
                    key={monthlyStatement.id}
                    sx={{
                        border: '1px solid',
                        borderColor: '#c0c0c0',
                        borderRadius: '4px',
                    }}
                >
                    <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls="panel1-content"
                        id="panel1-header"
                        sx={{
                            height: '25px',
                            minHeight: '25px !important',
                            padding: '0 8px',
                            '& .MuiAccordionSummary-content': {
                                margin: '0',
                            },
                        }}
                    >
                        <Typography
                            component="span"
                            sx={{
                                color: '#000000',
                                fontFamily: 'Meiryo',
                                fontSize: '14px',
                            }}
                        >
                            収支報告書番号 : {monthlyStatement.id} - 発行日:{' '}
                            {new Date(
                                monthlyStatement.issueDate
                            ).toLocaleString('ja-JP', {
                                year: 'numeric',
                                month: '2-digit',
                                day: '2-digit',
                            })}
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <table>
                            <tbody>
                                <tr>
                                    <td>
                                        <InputLabel
                                            htmlFor="monthlyStatementId"
                                            sx={InputLabelStyle}
                                        >
                                            収支報告書 ID
                                        </InputLabel>
                                    </td>
                                    <td>
                                        <TextField
                                            id="monthlyStatementId"
                                            variant="outlined"
                                            value={monthlyStatement.id}
                                            sx={{
                                                ...TextFieldStyle,
                                                background: '#E8ECF0',
                                            }}
                                            disabled
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <InputLabel
                                            htmlFor="monthlyStatementRentMoney"
                                            sx={InputLabelStyle}
                                        >
                                            家賃
                                        </InputLabel>
                                    </td>
                                    <td>
                                        <TextField
                                            id="monthlyStatementRentMoney"
                                            variant="outlined"
                                            value={monthlyStatement.rentMoney}
                                            sx={{
                                                ...TextFieldStyle,
                                                background: '#E8ECF0',
                                            }}
                                            disabled
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <InputLabel
                                            htmlFor="monthlyStatementCommonAreaCharge"
                                            sx={InputLabelStyle}
                                        >
                                            共益費
                                        </InputLabel>
                                    </td>
                                    <td>
                                        <TextField
                                            id="monthlyStatementCommonAreaCharge"
                                            variant="outlined"
                                            value={
                                                monthlyStatement.commonAreaCharge
                                            }
                                            sx={{
                                                ...TextFieldStyle,
                                                background: '#E8ECF0',
                                            }}
                                            disabled
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <InputLabel
                                            htmlFor="monthlyStatementAdministrationFee"
                                            sx={InputLabelStyle}
                                        >
                                            管理手数料
                                        </InputLabel>
                                    </td>
                                    <td>
                                        <TextField
                                            id="monthlyStatementAdministrationFee"
                                            variant="outlined"
                                            value={
                                                monthlyStatement.administrationFee
                                            }
                                            sx={{
                                                ...TextFieldStyle,
                                                background: '#E8ECF0',
                                            }}
                                            disabled
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <InputLabel
                                            htmlFor="issueDate"
                                            sx={InputLabelStyle}
                                        >
                                            発行日
                                        </InputLabel>
                                    </td>
                                    <td>
                                        <TextField
                                            id="issueDate"
                                            variant="outlined"
                                            value={new Date(
                                                monthlyStatement.issueDate
                                            ).toLocaleDateString('ja-JP', {
                                                year: 'numeric',
                                                month: '2-digit',
                                                day: '2-digit',
                                            })}
                                            sx={{
                                                ...TextFieldStyle,
                                                background: '#E8ECF0',
                                            }}
                                            disabled
                                        />
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </AccordionDetails>
                    <AccordionActions>
                        <Button
                            type="submit"
                            variant="outlined"
                            sx={ButtonStyle}
                            onClick={() =>
                                goToModification(monthlyStatement.id)
                            }
                        >
                            変更
                        </Button>
                        <Button
                            variant="outlined"
                            sx={ButtonStyle}
                            onClick={() => goToDeletion(monthlyStatement.id)}
                        >
                            削除
                        </Button>
                    </AccordionActions>
                </Accordion>
            ))}
        </Box>
    );
};
