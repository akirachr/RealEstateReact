import { useMutation, useQueryClient } from '@tanstack/react-query';
import { RealEstateCompanyRepresentativeBase } from '../../../interface/realEstateCompanyRepresentative.ts';
import { saveRealEstateCompanyRepresentative } from '../../../service/realEstateCompanyRepresentative.ts';

export const useRegisterRealEstateCompanyRepresentative = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (
            realEstateCompanyRepresentativeBase: RealEstateCompanyRepresentativeBase
        ) => {
            return saveRealEstateCompanyRepresentative(
                realEstateCompanyRepresentativeBase
            );
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['realEstateCompanyRepresentatives'],
            });
        },
    });
};
