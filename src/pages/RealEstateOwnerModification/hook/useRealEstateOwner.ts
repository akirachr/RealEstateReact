import { useQueryClient, useQuery, useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { RealEstateOwner } from '../../../interface/realEstateOwner.ts';
import {
    fetchRealEstateOwner,
    modifyRealEstateOwner,
} from '../../../service/realEstateOwner.ts';

export function useRealEstateOwner(selectedRealEstateOwnerId: number) {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const {
        data: realEstateOwner,
        isLoading: isRealEstateOwnerLoading,
        isError: isRealEstateOwnerError,
    } = useQuery<RealEstateOwner>({
        queryKey: ['realEstateOwner', selectedRealEstateOwnerId],
        queryFn: () => fetchRealEstateOwner(selectedRealEstateOwnerId),
        enabled: !!selectedRealEstateOwnerId,
//        staleTime: 60 * 1000,
    });

    const modification = useMutation({
        mutationFn: modifyRealEstateOwner,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['realEstateOwners'] });
            navigate('/realestateowner/search');
        },
        onError: (error) => {
            console.error('処理エラー:', error);
            alert('処理に失敗しました。');
        },
    });

    return {
        realEstateOwner,
        isRealEstateOwnerLoading,
        isRealEstateOwnerError,
        modification,
    };
}
