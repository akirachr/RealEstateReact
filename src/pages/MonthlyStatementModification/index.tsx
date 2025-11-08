import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@mui/material';
import { MonthlyStatementTable } from './component/MonthlyStatementTable.tsx';
import { ButtonStyle } from '../../style/style.js';

export default function MonthlyStatementModification() {
    const { id } = useParams<{ id: string }>();
    const [searchParams] = useSearchParams();
    const realEstateId = searchParams.get('realEstateId') ?? '';
    const realEstateName = searchParams.get('realEstateName') ?? '';
    const realEstateOwnerName = searchParams.get('realEstateOwnerName') ?? '';
    const navigate = useNavigate();
    const selectedMonthlyStatementId = id ? parseInt(id, 10) : null;

    const goToSearch = () =>
        navigate(
            `/realestatebusiness/monthlystatement?realEstateId=${encodeURIComponent(realEstateId)}&realEstateName=${encodeURIComponent(realEstateName)}&realEstateOwnerName=${encodeURIComponent(realEstateOwnerName)}`
        );

    return (
        <>
            <MonthlyStatementTable
                selectedMonthlyStatementId={selectedMonthlyStatementId}
            />

            <Button variant="outlined" onClick={goToSearch} sx={ButtonStyle}>
                戻る
            </Button>
        </>
    );
}
