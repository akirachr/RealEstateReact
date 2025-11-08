import { useState } from 'react';
import { Stack } from '@mui/material';
import { SearchRealEstateOwnerForm } from './component/SearchRealEstateOwnerForm.tsx';
import { ListRealEstateOwnerTable } from './component/ListRealEstateOwnerTable.tsx';
import { RealEstateOwner } from '../../interface/realEstateOwner.ts';

export default function RealEstateOwnerSearch() {
    const [realEstateOwner, setRealEstateOwner] =
        useState<RealEstateOwner | null | undefined>();

    return (
        <>
            <SearchRealEstateOwnerForm
                setRealEstateOwner={setRealEstateOwner}
            />
            <Stack sx={{ marginTop: '4px' }} spacing={1}>
                <ListRealEstateOwnerTable
                    realEstateOwner={
                        realEstateOwner
                    }
                />
            </Stack>
        </>
    );
}
