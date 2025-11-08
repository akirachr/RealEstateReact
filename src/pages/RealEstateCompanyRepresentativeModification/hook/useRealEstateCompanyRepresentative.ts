import { useQueryClient, useQuery, useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { RealEstateCompanyRepresentative } from '../../../interface/realEstateCompanyRepresentative.ts';
import {
    fetchRealEstateCompanyRepresentative,
    modifyRealEstateCompanyRepresentative,
} from '../../../service/realEstateCompanyRepresentative.ts';

export function useRealEstateCompanyRepresentative(
    selectedRealEstateCompanyRepresentativeId: number
) {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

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
                selectedRealEstateCompanyRepresentativeId
            ),
        enabled: !!selectedRealEstateCompanyRepresentativeId,
    });

    const modification = useMutation({
        mutationFn: modifyRealEstateCompanyRepresentative,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['realEstateCompanyRepresentatives'],
            });
            navigate('/realestatecompanyrepresentative/search');
        },
        onError: (error) => {
            console.error('処理エラー:', error);
            alert('処理に失敗しました。');
        },
    });

    return {
        realEstateCompanyRepresentative,
        isRealEstateCompanyRepresentativeLoading,
        isRealEstateCompanyRepresentativeError,
        modification,
    };
}
