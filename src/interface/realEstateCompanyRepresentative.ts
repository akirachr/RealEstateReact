export interface RealEstateCompanyRepresentativeBase {
    name: string;
    sector: string;
    emailAddress: string;
}

export interface RealEstateCompanyRepresentative extends RealEstateCompanyRepresentativeBase {
    id: number;
}

export interface RealEstateCompanyRepresentativePage {
    realEstateCompanyRepresentatives: RealEstateCompanyRepresentative[];
    totalPages: number;
}

export interface RealEstateCompanyRepresentativeSelectOption {
    value: number;
    label: string;
    realEstateCompanyRepresentative: RealEstateCompanyRepresentative;
}

export const setDefaultValuesToRealEstateCompanyRepresentativeBase =
    (): RealEstateCompanyRepresentativeBase => ({
        name: '',
        sector: '',
        emailAddress: '',
    });

export interface FormData {
    realEstateCompanyRepresentativeName: string;
    realEstateCompanyRepresentativeSector: string;
    realEstateCompanyRepresentativeEmailAddress: string;
}
