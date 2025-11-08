import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { RealEstateCompanyRepresentativePage } from '../../../interface/realEstateCompanyRepresentative.ts';
import { fetchRealEstateCompanyRepresentativePage } from '../../../service/realEstateCompanyRepresentative.ts';

export const useListRealEstateCompanyRepresentatives = (
    currentPage: number
) => {
    return useQuery<RealEstateCompanyRepresentativePage>({
        queryKey: ['realEstateCompanyRepresentatives', currentPage],
        queryFn: () => fetchRealEstateCompanyRepresentativePage(currentPage),
        placeholderData: keepPreviousData,
        staleTime: 1 * 60 * 1000,
    });
};
