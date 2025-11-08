import { useQueryClient, useQuery, useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { RealEstate } from '../../../interface/realEstate.ts';
import {
    fetchRealEstate,
    modifyRealEstate,
} from '../../../service/realEstate.ts';

export function useRealEstate(selectedRealEstateId: number) {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const {
        data: realEstate,
        isLoading: isRealEstateLoading,
        isError: isRealEstateError,
    } = useQuery<RealEstate>({
        queryKey: ['realEstate', selectedRealEstateId],
        queryFn: () => fetchRealEstate(selectedRealEstateId),
        enabled: !!selectedRealEstateId,
//        staleTime: 60 * 1000,
    });

    const modification = useMutation({
        mutationFn: modifyRealEstate,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['realEstate'] });
            navigate('/realestate/search');
        },
        onError: (error) => {
            console.error('処理エラー:', error);
            alert('処理に失敗しました。');
        },
    });

    return {
        realEstate,
        isRealEstateLoading,
        isRealEstateError,
        modification,
    };
}
