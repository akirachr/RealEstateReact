import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchRealEstateCompanyRepresentative } from '../../../service/realEstateCompanyRepresentative.ts';
import { RealEstateCompanyRepresentative } from '../../../interface/realEstateCompanyRepresentative.ts';

export const useSelectRealEstateCompanyRepresentative = (
    realEstateCompanyRepresentatives:
        | RealEstateCompanyRepresentative[]
        | undefined
) => {
    const [
        selectedRealEstateCompanyRepresentativeId,
        setSelectedRealEstateCompanyRepresentativeId,
    ] = useState<number | null>(null);

    const {
        data: realEstateCompanyRepresentative,
        isLoading: isRealEstateCompanyRepresentativeLoading,
        isError: isRealEstateCompanyRepresentativeError,
    } = useQuery<RealEstateCompanyRepresentative>({
        queryKey: [
            'realEstateCompanyRepresentative',
            selectedRealEstateCompanyRepresentativeId,
        ],
        queryFn: () =>
            fetchRealEstateCompanyRepresentative(
                selectedRealEstateCompanyRepresentativeId!
            ),
        enabled: !!selectedRealEstateCompanyRepresentativeId,
    });

    const updateSelectedRealEstateCompanyRepresentativeId = (value: string) => {
        const foundRealEstateCompanyRepresentative =
            realEstateCompanyRepresentatives?.find(
                (realEstateCompanyRepresentative) =>
                    realEstateCompanyRepresentative.id.toString() === value
            );
        if (foundRealEstateCompanyRepresentative) {
            setSelectedRealEstateCompanyRepresentativeId(
                foundRealEstateCompanyRepresentative.id
            );
        } else {
            setSelectedRealEstateCompanyRepresentativeId(null);
        }
    };

    return {
        realEstateCompanyRepresentative,
        isRealEstateCompanyRepresentativeLoading,
        isRealEstateCompanyRepresentativeError,
        updateSelectedRealEstateCompanyRepresentativeId,
    };
};
