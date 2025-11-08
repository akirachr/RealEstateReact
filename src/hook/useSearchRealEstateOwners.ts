import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchRealEstateOwners } from '../service/realEstateOwner.ts';
import { RealEstateOwner } from '../interface/realEstateOwner.ts';

export const useSearchRealEstateOwners = () => {
    const [inputValue, setInputValue] = useState<string>('');
    const [debouncedInputValue, setDebouncedInputValue] = useState<string>('');

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedInputValue(inputValue);
        }, 200);

        return () => {
            clearTimeout(handler);
        };
    }, [inputValue]);

    const { data: realEstateOwners } = useQuery<RealEstateOwner[]>({
        queryKey: ['realEstateOwners', debouncedInputValue],
        queryFn: () => fetchRealEstateOwners(debouncedInputValue),
        enabled: !!debouncedInputValue,
    });

    return {
        realEstateOwners,
        setInputValue,
    };
};
