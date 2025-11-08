import { useState } from 'react';
import SearchRealEstateForm from './component/SearchRealEstateForm.tsx';
import ListRealEstateTable from './component/ListRealEstateTable.tsx';

export default function RealEstateSearch() {
    const [selectedRealEstateOwnerId, setSelectedRealEstateOwnerId] = useState<
        number | undefined
    >(undefined);
    const [selectedRealEstateOwnerName, setSelectedRealEstateOwnerName] =
        useState<string>('');

    return (
        <>
            <SearchRealEstateForm
                setSelectedRealEstateOwnerId={setSelectedRealEstateOwnerId}
                setSelectedRealEstateOwnerName={setSelectedRealEstateOwnerName}
            />

            <ListRealEstateTable
                selectedRealEstateOwnerId={selectedRealEstateOwnerId}
                selectedRealEstateOwnerName={selectedRealEstateOwnerName}
            />
        </>
    );
}
