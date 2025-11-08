import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchRealEstateCompanyRepresentatives } from '../../../service/realEstateCompanyRepresentative.ts';
import { RealEstateCompanyRepresentative } from '../../../interface/realEstateCompanyRepresentative.ts';

export const useSearchRealEstateCompanyRepresentatives = () => {
    const [inputValue, setInputValue] = useState('');
    const [debouncedInputValue, setDebouncedInputValue] = useState('');

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedInputValue(inputValue);
        }, 200);

        return () => {
            clearTimeout(handler);
        };
    }, [inputValue]);

    const { data: realEstateCompanyRepresentatives } = useQuery<
        RealEstateCompanyRepresentative[]
    >({
        queryKey: ['realEstateCompanyRepresentatives', debouncedInputValue],
        queryFn: () =>
            fetchRealEstateCompanyRepresentatives(debouncedInputValue),
        enabled: !!debouncedInputValue,
    });

    return {
        realEstateCompanyRepresentatives,
        setInputValue,
    };
};
