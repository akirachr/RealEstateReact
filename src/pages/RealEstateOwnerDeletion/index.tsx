import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';
import { RealEstateOwnerTable } from './component/RealEstateOwnerTable.tsx';
import { ButtonStyle } from '../../style/style.js';
// import '../../style.css';

export default function RealEstateOwnerDeletion() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const selectedRealEstateOwnerId: number = id ? parseInt(id, 10) : NaN;

    const goToSearch = () => navigate('/realestateowner/search');

    return (
        <>
            <RealEstateOwnerTable
                selectedRealEstateOwnerId={selectedRealEstateOwnerId}
            />
            <Button variant="outlined" onClick={goToSearch} sx={ButtonStyle}>
                戻る
            </Button>
        </>
    );
}
