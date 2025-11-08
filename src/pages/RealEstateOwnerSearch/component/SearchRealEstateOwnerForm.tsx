import React, { Dispatch, SetStateAction } from 'react';
import Box from '@mui/material/Box';
import { InputLabel } from '@mui/material';
import { RealEstateOwnerAutocomplete } from '../../../component/RealEstateOwnerAutocomplete.tsx';
import {
    RealEstateOwner,
} from '../../../interface/realEstateOwner.ts';
import { InputLabelStyle } from '../../../style/style.js';

interface SearchRealEstateOwnersFormProps {
    setRealEstateOwner: Dispatch<SetStateAction<RealEstateOwner | null | undefined>>;
}

export const SearchRealEstateOwnerForm: React.FC<
    SearchRealEstateOwnersFormProps
> = ({ setRealEstateOwner }) => {
    return (
        <Box
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                marginLeft: '0px',
                marginTop: '0px',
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
                    setRealEstateOwner={setRealEstateOwner}
                />
            </Box>
        </Box>
    );
};
