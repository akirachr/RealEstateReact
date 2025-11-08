import { useMutation, useQueryClient } from '@tanstack/react-query';
import { saveRealEstate } from '../../../service/realEstate.ts';

export const useRegisterRealEstate = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (formData: FormData) => {
            return saveRealEstate(formData);
        },
        onSuccess: () => {
            queryClient.removeQueries({ queryKey: ['realEstateOwners'] });
        },
    });
};
