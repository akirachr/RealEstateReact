import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';
import { RealEstateCompanyRepresentativeTable } from './component/RealEstateCompanyRepresentativeTable.tsx';
import { ButtonStyle } from '../../style/style.js';
//import '../../style.css';

export default function RealEstateCompanyRepresentativeModification() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const selectedRealEstateCompanyRepresentativeId = id
        ? parseInt(id, 10)
        : null;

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
