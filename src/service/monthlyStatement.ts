import axios from 'axios';
import {
    MonthlyStatementBase,
    MonthlyStatement,
    MonthlyStatementPage,
} from '../interface/monthlyStatement.ts';

const API_BASE_URL = 'http://localhost:8080/RealEstate/monthlystatement';

export const saveMonthlyStatement = async (
    monthlyStatementBase: MonthlyStatementBase
): Promise<void> => {
    await axios.post<void>(`${API_BASE_URL}`, monthlyStatementBase);
};

export const fetchMonthlyStatementPage = async (
    page: number
): Promise<MonthlyStatementPage> => {
    const pageNumber = page < 1 ? 1 : page;
    const { data } = await axios.get(`${API_BASE_URL}`, {
        params: {
            page: pageNumber,
        },
    });
    return data;
};

export const fetchMonthlyStatement = async (
    id: number | null
): Promise<MonthlyStatement> => {
    const response = await axios.get(`${API_BASE_URL}/${id}`);
    return response.data;
};

export const modifyMonthlyStatement = async (
    monthlyStatement: MonthlyStatement
): Promise<void> => {
    await axios.put(`${API_BASE_URL}`, monthlyStatement);
};

export async function deleteMonthlyStatement(id: number | null): Promise<void> {
    await axios.delete(`${API_BASE_URL}/${id}`);
}
