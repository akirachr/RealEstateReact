export interface RealEstateOwnerBase {
    name: string;
    address: string;
    phoneNumber: string;
    faxNumber?: string;
    emailAddress: string;
}

export interface RealEstateOwner extends RealEstateOwnerBase {
    id: number;
}

export interface RealEstateOwnerPage {
    realEstateOwners: RealEstateOwner[];
    totalPages: number;
}

export interface RealEstateOwnerSelectOption {
    value: number;
    label: string;
    realEstateOwner: RealEstateOwner;
}

export const setDefaultValuesToRealEstateOwnerBase =
    (): RealEstateOwnerBase => ({
        name: '',
        address: '',
        phoneNumber: '',
        faxNumber: '',
        emailAddress: '',
    });
