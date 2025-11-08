import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { MonthlyStatementPage } from '../../../interface/monthlyStatement.ts';
import { fetchMonthlyStatementPage } from '../../../service/monthlyStatement.ts';

export const useListMonthlyStatements = (currentPage: number) => {
    return useQuery<MonthlyStatementPage>({
        queryKey: ['monthlyStatements', currentPage],
        queryFn: () => fetchMonthlyStatementPage(currentPage),
        placeholderData: keepPreviousData,
        staleTime: 1 * 60 * 1000,
    });
};
