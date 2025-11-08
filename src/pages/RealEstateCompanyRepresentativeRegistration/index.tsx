import { Box } from '@mui/material';
import { RegisterRealEstateCompanyRepresentativeForm } from './component/RegisterRealEstateCompanyRepresentativeForm.tsx';
import { ListRealEstateCompanyRepresentativesTable } from './component/ListRealEstateCompanyRepresentativesTable.tsx';

export default function RealEstateCompanyRepresentativeRegistration() {
    return (
        <Box
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            <Box sx={{ flexShrink: 0 }}>
                <RegisterRealEstateCompanyRepresentativeForm />
            </Box>

            <Box
                sx={{
                    flexGrow: 1,
                    overflowY: 'auto',
                    minHeight: 0,
                }}
            >
                <ListRealEstateCompanyRepresentativesTable />
            </Box>
        </Box>
    );
}
