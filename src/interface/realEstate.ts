import { RealEstateOwner } from './realEstateOwner.ts';

export interface RealEstateBase {
	realEstateOwnerId: string;
	name: string;
	address: string;
	engagementAgreementFile: FileList;
	estateAgreementFile: FileList;
}

export interface RealEstate extends RealEstateBase {
    id: number;
	realEstateOwner: RealEstateOwner;
	engagementAgreementName: string;
	estateAgreementName: string;
}
