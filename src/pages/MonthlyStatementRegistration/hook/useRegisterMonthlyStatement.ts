import { useMutation, useQueryClient } from '@tanstack/react-query';
import { MonthlyStatementBase } from '../../../interface/monthlyStatement.ts';
import { saveMonthlyStatement } from '../../../service/monthlyStatement.ts';

export const useRegisterMonthlyStatement = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (monthlyStatementBase: MonthlyStatementBase) => {
            return saveMonthlyStatement(monthlyStatementBase);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['monthlyStatements'] });
        },
    });
};
