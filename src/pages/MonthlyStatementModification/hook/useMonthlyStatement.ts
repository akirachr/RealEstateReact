import { useQueryClient, useQuery, useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { MonthlyStatement } from '../../../interface/monthlyStatement.ts';
import {
    fetchMonthlyStatement,
    modifyMonthlyStatement,
} from '../../../service/monthlyStatement.ts';

export function useMonthlyStatement(
    selectedMonthlyStatementId: number,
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
        staleTime: 60 * 1000,
    });

    const modification = useMutation({
        mutationFn: modifyMonthlyStatement,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['monthlyStatements'] });
            navigate(
                `/realestatebusiness/monthlystatement?realEstateId=${encodeURIComponent(realEstateId)}&realEstateName=${encodeURIComponent(realEstateName)}&realEstateOwnerName=${encodeURIComponent(realEstateOwnerName)}`
            );
        },
        onError: (error) => {
            console.error('処理エラー:', error);
            alert('処理に失敗しました。');
        },
    });

    return {
        monthlyStatement,
        isMonthlyStatementLoading,
        isMonthlyStatementError,
        modification,
    };
}
