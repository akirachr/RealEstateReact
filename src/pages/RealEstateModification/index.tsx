import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';
import { ButtonStyle } from '../../style/style.js';
import { RealEstateTable } from './component/RealEstateTable.tsx';

export default function RealEstateModification() {
    const { id } = useParams();
    const navigate = useNavigate();
    const selectedRealEstateId = id ? parseInt(id, 10) : null;

    const goToSearch = () => navigate('/realestate/search');

    return (
        <>
            <RealEstateTable selectedRealEstateId={selectedRealEstateId} />
            <Button
                type="button"
                variant="outlined"
                sx={ButtonStyle}
                onClick={() => goToSearch()}
            >
                戻る
            </Button>
        </>
    );
}
