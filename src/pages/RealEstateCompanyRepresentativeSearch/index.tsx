import { useState } from 'react';
import { Stack } from '@mui/material';
import { SearchRealEstateCompanyRepresentativeForm } from './component/SearchRealEstateCompanyRepresentativeForm.tsx';
import { ListRealEstateCompanyRepresentativeTable } from './component/ListRealEstateCompanyRepresentativeTable.tsx';
//import '../../style.css';
import { RealEstateCompanyRepresentative } from '../../interface/realEstateCompanyRepresentative.ts';

export default function RealEstateOwnerSearch() {
    const [realEstateCompanyRepresentative, setRealEstateCompanyRepresentative] =
        useState<RealEstateCompanyRepresentative | null | undefined>();

    return (
        <>
            <SearchRealEstateCompanyRepresentativeForm
                setRealEstateCompanyRepresentative={
                    setRealEstateCompanyRepresentative
                }
            />
            <Stack sx={{ marginTop: '4px' }} spacing={1}>
                <ListRealEstateCompanyRepresentativeTable
                    realEstateCompanyRepresentative={
                        realEstateCompanyRepresentative
                    }
                />
            </Stack>
        </>
    );
}
