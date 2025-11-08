import axios from 'axios';
import { RealEstate } from '../interface/realEstate.ts';

const API_BASE_URL = 'http://localhost:8080/RealEstate/realestate';

export const saveRealEstate = async (
    formData: FormData
): Promise<RealEstate> => {
    const { data: realEstate } = await axios.post<RealEstate>(
        `${API_BASE_URL}`,
        formData,
        {
            headers: { 'Content-Type': 'multipart/form-data' },
        }
    );
    return realEstate;
};

export const fetchRealEstates = async (
    ownerId: number
): Promise<RealEstate[]> => {
    try {
        const { data: realEstates } = await axios.get<RealEstate[]>(
            `${API_BASE_URL}`,
            {
                params: {
                    id: ownerId.toString(),
                },
            }
        );
        return realEstates;
    } catch (error) {
        console.error('不動産データの取得に失敗しました:', error);
        throw new Error('不動産データの取得に失敗しました。');
    }
};

export const fetchRealEstate = async (id: number): Promise<RealEstate> => {
    const { data: realEstate } = await axios.get<RealEstate>(
        `${API_BASE_URL}/${id}`
    );

    if (!realEstate || Object.keys(realEstate).length === 0) {
        throw new Error(`不動産ID ${id} のレコードが見つかりませんでした。`);
    }
    return realEstate;
};

export const modifyRealEstate = async (
    realEstate: RealEstate
): Promise<void> => {
    await axios.put<void>(`${API_BASE_URL}`, realEstate);
};

export async function deleteRealEstate(id: number): Promise<void> {
    await axios.delete<void>(`${API_BASE_URL}/${id}`);
}
