import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { RealEstateOwnerPage } from '../../../interface/realEstateOwner.ts';
import { fetchRealEstateOwnerPage } from '../../../service/realEstateOwner.ts';

export const useListRealEstateOwners = (currentPage: number) => {
    return useQuery<RealEstateOwnerPage>({
        queryKey: ['realEstateOwners', currentPage],
        queryFn: () => fetchRealEstateOwnerPage(currentPage),
        placeholderData: keepPreviousData,
        staleTime: 1 * 60 * 1000,
    });
};
