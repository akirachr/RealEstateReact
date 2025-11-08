import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { TextField, InputLabel, Button } from '@mui/material';
import { RealEstateCompanyRepresentative } from '../../../interface/realEstateCompanyRepresentative.ts';
import { realEstateCompanyRepresentativeSchema } from '../../../validation/realEstateCompanyRepresentative.ts';
import { useRealEstateCompanyRepresentative } from '../hook/useRealEstateCompanyRepresentative.ts';
import {
    InputLabelStyle,
    TextFieldStyle,
    ButtonStyle,
} from '../../../style/style.js';

interface RealEstateCompanyRepresentativeTableProps {
    selectedRealEstateCompanyRepresentativeId: number | null;
}

export const RealEstateCompanyRepresentativeTable: React.FC<
    RealEstateCompanyRepresentativeTableProps
> = ({ selectedRealEstateCompanyRepresentativeId }) => {
    const {
        realEstateCompanyRepresentative,
        isRealEstateCompanyRepresentativeLoading,
        isRealEstateCompanyRepresentativeError,
        modification,
    } = useRealEstateCompanyRepresentative(
        selectedRealEstateCompanyRepresentativeId as number
    );

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset: resetForm,
    } = useForm<RealEstateCompanyRepresentative>({
        defaultValues: realEstateCompanyRepresentative,
        resolver: yupResolver(realEstateCompanyRepresentativeSchema),
    });

    useEffect(() => {
        if (realEstateCompanyRepresentative) {
            resetForm(realEstateCompanyRepresentative);
        }
    }, [realEstateCompanyRepresentative, resetForm]);

    const onSubmit = (
        realEstateCompanyRepresentative: RealEstateCompanyRepresentative
    ) => {
        if (!selectedRealEstateCompanyRepresentativeId) return;
        modification.mutate(realEstateCompanyRepresentative);
    };

    if (isRealEstateCompanyRepresentativeLoading) {
        return <div>ローディング中...</div>;
    }

    if (isRealEstateCompanyRepresentativeError) {
        return <div>データの読み込みに失敗しました。</div>;
    }
    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <table>
                <tbody>
                    <tr>
                        <td>
                            <InputLabel
                                htmlFor="realEstateCompanyRepresentativeId"
                                sx={InputLabelStyle}
                            >
                                ID
                            </InputLabel>
                        </td>
                        <td>
                            <TextField
                                id="realEstateCompanyRepresentativeId"
                                variant="outlined"
                                sx={TextFieldStyle}
                                {...register('id')}
                                disabled
                            />
                        </td>
                        <td></td>
                    </tr>
                    <tr>
                        <td>
                            <InputLabel
                                htmlFor="realEstateCompanyRepresentativeName"
                                sx={InputLabelStyle}
                            >
                                氏名
                            </InputLabel>
                        </td>
                        <td>
                            <TextField
                                id="realEstateCompanyRepresentativeName"
                                variant="outlined"
                                sx={TextFieldStyle}
                                placeholder="氏名を入力してください。"
                                {...register('name')}
                            />
                        </td>
                        <td className="error">{errors.name?.message}</td>
                    </tr>
                    <tr>
                        <td>
                            <InputLabel
                                htmlFor="realEstateCompanyRepresentativeSector"
                                sx={InputLabelStyle}
                            >
                                部署
                            </InputLabel>
                        </td>
                        <td>
                            <TextField
                                id="realEstateCompanyRepresentativeSector"
                                variant="outlined"
                                sx={TextFieldStyle}
                                placeholder="部署を入力してください。"
                                {...register('sector')}
                            />
                        </td>
                        <td className="error">{errors.sector?.message}</td>
                    </tr>
                    <tr>
                        <td>
                            <InputLabel
                                htmlFor="realEstateCompanyRepresentativeEmail"
                                sx={InputLabelStyle}
                            >
                                メールアドレス
                            </InputLabel>
                        </td>
                        <td>
                            <TextField
                                id="realEstateCompanyRepresentativeEmail"
                                variant="outlined"
                                sx={TextFieldStyle}
                                placeholder="メールアドレスを入力してください。"
                                {...register('emailAddress')}
                            />
                        </td>
                        <td className="error">
                            {errors.emailAddress?.message}
                        </td>
                    </tr>
                    <tr>
                        <td></td>
                        <td>
                            <Button
                                type="submit"
                                variant="outlined"
                                sx={ButtonStyle}
                            >
                                更新
                            </Button>
                        </td>
                        <td></td>
                    </tr>
                </tbody>
            </table>
        </form>
    );
};
