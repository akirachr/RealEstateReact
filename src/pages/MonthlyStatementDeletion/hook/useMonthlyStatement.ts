import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    fetchMonthlyStatement,
    deleteMonthlyStatement,
} from '../../../service/monthlyStatement.ts';
import { MonthlyStatement } from '../../../interface/monthlyStatement.ts';

export function useMonthlyStatement(
    selectedMonthlyStatementId: number | null,
    realEstateId: string,
    realEstateName: string,
    realEstateOwnerName: string
) {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const {
        data: monthlyStatement,
        isLoading: isMonthlyStatementLoading,
        isError: isMonthlyStatementError,
    } = useQuery<MonthlyStatement>({
        queryKey: ['monthlyStatement', selectedMonthlyStatementId],
        queryFn: () => fetchMonthlyStatement(selectedMonthlyStatementId),
        enabled: !!selectedMonthlyStatementId,
    });

    const deletion = useMutation({
        mutationFn: deleteMonthlyStatement,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['monthlyStatements'] });
            queryClient.removeQueries({
                queryKey: ['monthlyStatement', selectedMonthlyStatementId],
            });
            navigate(
                `/realestatebusiness/monthlystatement?realEstateId=${encodeURIComponent(realEstateId)}&realEstateName=${encodeURIComponent(realEstateName)}&realEstateOwnerName=${encodeURIComponent(realEstateOwnerName)}`
            );
        },
        onError: (error) => {
            console.error('処理エラー:', error);
            console.log('処理に失敗しました。');
        },
    });

    return {
        monthlyStatement,
        isMonthlyStatementLoading,
        isMonthlyStatementError,
        deletion,
    };
}
