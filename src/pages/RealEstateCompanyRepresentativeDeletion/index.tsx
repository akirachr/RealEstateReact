import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';
import { RealEstateCompanyRepresentativeTable } from './component/RealEstateCompanyRepresentativeTable.tsx';
import { ButtonStyle } from '../../style/style.js';

export default function RealEstateCompanyRepresentativeDeletion() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const selectedRealEstateCompanyRepresentativeId: number = id
        ? parseInt(id, 10)
        : NaN;

    const goToSearch = () =>
        navigate('/realestatecompanyrepresentative/search');

    return (
        <>
            <RealEstateCompanyRepresentativeTable
                selectedRealEstateCompanyRepresentativeId={
                    selectedRealEstateCompanyRepresentativeId
                }
            />
            <Button variant="outlined" onClick={goToSearch} sx={ButtonStyle}>
                戻る
            </Button>
        </>
    );
}
