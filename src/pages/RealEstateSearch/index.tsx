import { useState } from 'react';
import SearchRealEstateForm from './component/SearchRealEstateForm.tsx';
import ListRealEstateTable from './component/ListRealEstateTable.tsx';

export default function RealEstateSearch() {
    const [selectedRealEstateOwnerId, setSelectedRealEstateOwnerId] = useState<number | undefined>(
        undefined
    );

    return (
        <>
            <SearchRealEstateForm setSelectedRealEstateOwnerId={setSelectedRealEstateOwnerId} />

            <ListRealEstateTable selectedRealEstateOwnerId={selectedRealEstateOwnerId} />
        </>
    );
}
