import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@mui/material';
import { RegisterMonthlyStatementForm } from './component/RegisterMonthlyStatementForm.tsx';
import { ButtonStyle } from '../../style/style.js';

export default function MonthlyStatementRegistration() {
    const [searchParams] = useSearchParams();
    const realEstateId = searchParams.get('realEstateId') ?? '';
    const realEstateName = searchParams.get('realEstateName') ?? '';
    const realEstateOwnerName = searchParams.get('realEstateOwnerName') ?? '';
    const navigate = useNavigate();

    const goToSearch = () =>
        navigate(
            `/realestatebusiness/monthlystatement?realEstateId=${encodeURIComponent(realEstateId)}&realEstateName=${encodeURIComponent(realEstateName)}&realEstateOwnerName=${encodeURIComponent(realEstateOwnerName)}`
        );

    return (
        <>
            <RegisterMonthlyStatementForm />

            <Button variant="outlined" onClick={goToSearch} sx={ButtonStyle}>
                戻る
            </Button>
        </>
    );
}
