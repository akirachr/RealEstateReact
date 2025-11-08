import axios, { AxiosResponse } from 'axios';
import {
    RealEstateCompanyRepresentativeBase,
    RealEstateCompanyRepresentative,
    RealEstateCompanyRepresentativePage,
} from '../interface/realEstateCompanyRepresentative.ts';

const API_BASE_URL =
    'http://localhost:8080/RealEstate/realestatecompanyrepresentative';

export const saveRealEstateCompanyRepresentative = async (
    realEstateCompanyRepresentativeBase: RealEstateCompanyRepresentativeBase
): Promise<string> => {
    const response: AxiosResponse<string> = await axios.post<
        string,
        AxiosResponse<string>,
        RealEstateCompanyRepresentativeBase
    >(`${API_BASE_URL}`, realEstateCompanyRepresentativeBase);

    return response.data;
};

export const fetchRealEstateCompanyRepresentativePage = async (
    page: number
): Promise<RealEstateCompanyRepresentativePage> => {
    const pageNumber = page < 1 ? 1 : page;
    const { data: realEstateCompanyRepresentativePage } =
        await axios.get<RealEstateCompanyRepresentativePage>(
            `${API_BASE_URL}`,
            {
                params: {
                    page: pageNumber,
                },
            }
        );
    return realEstateCompanyRepresentativePage;
};

export const fetchRealEstateCompanyRepresentatives = async (
    searchValue: string
): Promise<RealEstateCompanyRepresentative[]> => {
    if (!searchValue) {
        return [];
    }
    const response = await axios.get(`${API_BASE_URL}`, {
        params: { searchValue },
    });
    return response.data;
};

export const fetchRealEstateCompanyRepresentative = async (
    id: number
): Promise<RealEstateCompanyRepresentative> => {
    const response = await axios.get(`${API_BASE_URL}/${id}`);
    return response.data;
};

export const modifyRealEstateCompanyRepresentative = async (
    realEstateCompanyRepresentative: RealEstateCompanyRepresentative
): Promise<void> => {
    await axios.put(`${API_BASE_URL}`, realEstateCompanyRepresentative);
};

export async function deleteRealEstateCompanyRepresentative(
    id: number
): Promise<void> {
    await axios.delete(`${API_BASE_URL}/${id}`);
}
