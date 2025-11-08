import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    fetchRealEstateCompanyRepresentative,
    deleteRealEstateCompanyRepresentative,
} from '../../../service/realEstateCompanyRepresentative.ts';
import { RealEstateCompanyRepresentative } from '../../../interface/realEstateCompanyRepresentative.ts';

export function useRealEstateCompanyRepresentative(
    selectedRealEstateCompanyRepresentativeId: number
) {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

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

    const deletion = useMutation({
        mutationFn: deleteRealEstateCompanyRepresentative,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['realEstateCompanyRepresentatives'] });
            queryClient.removeQueries({
                queryKey: [
                    'realEstateCompanyRepresentative',
                    selectedRealEstateCompanyRepresentativeId,
                ],
            });
            navigate('/realestatecompanyrepresentative/search');
        },
        onError: (error) => {
            console.error('処理エラー:', error);
            console.log('処理に失敗しました。');
        },
    });

    return {
        realEstateCompanyRepresentative,
        isRealEstateCompanyRepresentativeLoading,
        isRealEstateCompanyRepresentativeError,
        deletion,
    };
}
