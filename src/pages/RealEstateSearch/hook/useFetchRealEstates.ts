import { useQuery } from '@tanstack/react-query';
import { RealEstate } from '../../../interface/realEstate.ts';
import { fetchRealEstates } from '../../../service/realEstate.ts';

export const useFetchRealEstates = (ownerId: number | undefined) => {
    const { data } = useQuery<RealEstate[]>({
        queryKey: ['realEstatesByOwner', ownerId],
        queryFn: () => {
            if (ownerId === undefined) {
                throw new Error('ownerId が指定されていません。');
            }
            return fetchRealEstates(ownerId);
        },
        enabled: ownerId !== undefined && ownerId > 0,
    });

    return {
        realEstates: data ?? [],
    };
};
