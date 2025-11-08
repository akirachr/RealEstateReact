import axios, { AxiosResponse } from 'axios';
import {
    RealEstateOwnerBase,
    RealEstateOwner,
    RealEstateOwnerPage,
} from '../interface/realEstateOwner.ts';

const API_BASE_URL = 'http://localhost:8080/RealEstate/realestateowner';

export const saveRealEstateOwner = async (
    realEstateOwnerBase: RealEstateOwnerBase
): Promise<string> => {
    const response: AxiosResponse<string> = await axios.post<
        string,
        AxiosResponse<string>,
        RealEstateOwnerBase
    >(`${API_BASE_URL}`, realEstateOwnerBase);

    return response.data;
};

export const fetchRealEstateOwnerPage = async (
    page: number
): Promise<RealEstateOwnerPage> => {
    const pageNumber = page < 1 ? 1 : page;
    const { data: realEstateOwnerPage } = await axios.get<RealEstateOwnerPage>(
        `${API_BASE_URL}`,
        {
            params: {
                page: pageNumber,
            },
        }
    );
    return realEstateOwnerPage;
};

export const fetchRealEstateOwners = async (
    searchValue: string
): Promise<RealEstateOwner[]> => {
    if (!searchValue) {
        return [];
    }
    const { data: realEstateOwners } = await axios.get<RealEstateOwner[]>(
        `${API_BASE_URL}`,
        {
            params: { searchValue },
        }
    );
    return realEstateOwners;
};

export const fetchRealEstateOwner = async (
    id: number
): Promise<RealEstateOwner> => {
    const { data: realEstateOwner } = await axios.get<RealEstateOwner>(
        `${API_BASE_URL}/${id}`
    );
    return realEstateOwner;
};

export const modifyRealEstateOwner = async (
    realEstateOwner: RealEstateOwner
): Promise<void> => {
    await axios.put<void>(`${API_BASE_URL}`, realEstateOwner);
};

export async function deleteRealEstateOwner(id: number): Promise<void> {
    await axios.delete<void>(`${API_BASE_URL}/${id}`);
}
