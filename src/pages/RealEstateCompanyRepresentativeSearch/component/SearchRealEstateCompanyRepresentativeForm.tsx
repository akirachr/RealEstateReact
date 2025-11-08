import React, { Dispatch, SetStateAction } from 'react';
import Box from '@mui/material/Box';
import { InputLabel } from '@mui/material';
import { RealEstateCompanyRepresentativeAutocomplete } from '../../../component/RealEstateCompanyRepresentativeAutocomplete.tsx';
import {
    RealEstateCompanyRepresentative,
} from '../../../interface/realEstateCompanyRepresentative.ts';
import { InputLabelStyle } from '../../../style/style.js';

interface SearchRealEstateCompanyRepresentativesFormProps {
    setRealEstateCompanyRepresentative: Dispatch<SetStateAction<RealEstateCompanyRepresentative | null | undefined>>;
}


export const SearchRealEstateCompanyRepresentativeForm: React.FC<
    SearchRealEstateCompanyRepresentativesFormProps
> = ({ setRealEstateCompanyRepresentative }) => {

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
            <InputLabel sx={InputLabelStyle}>担当者</InputLabel>
            <Box
                sx={{
                    width: '500px',
                    height: '25px',
                    minWidth: '200px',
                }}
            >
                            <RealEstateCompanyRepresentativeAutocomplete
                                setRealEstateCompanyRepresentative={setRealEstateCompanyRepresentative}
                            />
            </Box>
        </Box>
    );
};
