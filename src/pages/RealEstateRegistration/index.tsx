import { useState } from 'react';
import RegisterRealEstateForm from './component/RegisterRealEstateForm.tsx';
import ListRealEstateTable from './component/ListRealEstateTable.tsx';
import { RealEstate } from '../../interface/realEstate.ts';

export default function RealEstateRegistration() {
    const [realEstate, setRealEstate] = useState<RealEstate | undefined>();

    return (
        <>
            <RegisterRealEstateForm setRealEstate={setRealEstate} />

            <ListRealEstateTable realEstate={realEstate} />
        </>
    );
}
