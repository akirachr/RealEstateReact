import { Box, Typography } from '@mui/material';
import { RegisterMonthlyStatementForm } from './component/RegisterMonthlyStatementForm.tsx';
import { ListMonthlyStatementsTable } from './component/ListMonthlyStatementsTable.tsx';

export default function MonthlyStatement() {
    return (
        <Box
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            <Typography
                sx={{
                    color: '#3e0de0ff',
                    fontFamily: 'Meiryo',
                    fontSize: '14px',
                    marginTop: '4px',
                    marginLeft: '10px',
                }}
            >
                収支報告書
            </Typography>
            <Box sx={{ flexShrink: 0 }}>
                <RegisterMonthlyStatementForm />
            </Box>

            <Box
                sx={{
                    flexGrow: 1,
                    overflowY: 'auto',
                    minHeight: 0,
                }}
            >
                <ListMonthlyStatementsTable />
            </Box>
        </Box>
    );
}
