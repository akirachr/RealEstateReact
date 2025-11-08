import { Dispatch, SetStateAction } from 'react';
import Box from '@mui/material/Box';
import { InputLabel } from '@mui/material';
import { RealEstateOwnerAutocomplete } from '../../../component/RealEstateOwnerAutocomplete.tsx';
import { InputLabelStyle } from '../../../style/style.js';

interface SearchRealEstateFormProps {
    setSelectedRealEstateOwnerId: Dispatch<SetStateAction<number | undefined>>;
    setSelectedRealEstateOwnerName: Dispatch<SetStateAction<string>>;
}

export default function SearchRealEstateForm({
    setSelectedRealEstateOwnerId,
    setSelectedRealEstateOwnerName,
}: SearchRealEstateFormProps) {
    return (
        <div
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                marginLeft: '4px',
                marginTop: '4px',
            }}
        >
            <InputLabel sx={InputLabelStyle}>不動産オーナー</InputLabel>
            <Box
                sx={{
                    width: '500px',
                    height: '25px',
                    minWidth: '200px',
                }}
            >
                <RealEstateOwnerAutocomplete
                    setSelectedRealEstateOwnerId={setSelectedRealEstateOwnerId}
                    setSelectedRealEstateOwnerName={setSelectedRealEstateOwnerName}
                />
            </Box>
        </div>
    );
}
