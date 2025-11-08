import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    fetchRealEstateOwner,
    deleteRealEstateOwner,
} from '../../../service/realEstateOwner.ts';
import { RealEstateOwner } from '../../../interface/realEstateOwner.ts';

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
    });

    const deletion = useMutation({
        mutationFn: deleteRealEstateOwner,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['realEstateOwners'] });
            queryClient.removeQueries({
                queryKey: ['realEstateOwner', selectedRealEstateOwnerId],
            });
            navigate('/realestateowner/search');
        },
        onError: (error) => {
            console.error('処理エラー:', error);
            console.log('処理に失敗しました。');
        },
    });

    return {
        realEstateOwner,
        isRealEstateOwnerLoading,
        isRealEstateOwnerError,
        deletion,
    };
}
