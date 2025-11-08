import { useMutation, useQueryClient } from '@tanstack/react-query';
import { RealEstateOwnerBase } from '../../../interface/realEstateOwner.ts';
import { saveRealEstateOwner } from '../../../service/realEstateOwner.ts';

export const useRegisterRealEstateOwner = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (realEstateOwnerBase: RealEstateOwnerBase) => {
            return saveRealEstateOwner(realEstateOwnerBase);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['realEstateOwners'] });
        },
    });
};
