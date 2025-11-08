import { Box } from '@mui/material';
import { RegisterRealEstateOwnerForm } from './component/RegisterRealEstateOwnerForm.tsx';
import { ListRealEstateOwnersTable } from './component/ListRealEstateOwnersTable.tsx';

export default function RealEstateOwnerRegistration() {
    return (
        <Box
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            <Box sx={{ flexShrink: 0 }}>
                <RegisterRealEstateOwnerForm />
            </Box>

            <Box
                sx={{
                    flexGrow: 1,
                    overflowY: 'auto',
                    minHeight: 0,
                }}
            >
                <ListRealEstateOwnersTable />
            </Box>
        </Box>
    );
}
