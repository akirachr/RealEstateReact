import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { TextField, InputLabel, Button, Typography } from '@mui/material';
import { RealEstateOwner } from '../../../interface/realEstateOwner.ts';
import { realEstateOwnerSchema } from '../../../validation/realEstateOwner.ts';
import { useRealEstateOwner } from '../hook/useRealEstateOwner.ts';
import {
    InputLabelStyle,
    TextFieldStyle,
    ButtonStyle,
} from '../../../style/style.js';

interface RealEstateOwnerTableProps {
    selectedRealEstateOwnerId: number | null;
}

export const RealEstateOwnerTable: React.FC<RealEstateOwnerTableProps> = ({
    selectedRealEstateOwnerId,
}) => {
    const {
        realEstateOwner,
        isRealEstateOwnerLoading,
        isRealEstateOwnerError,
        modification,
    } = useRealEstateOwner(selectedRealEstateOwnerId as number);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset: resetForm,
    } = useForm<RealEstateOwner>({
        defaultValues: realEstateOwner,
        resolver: yupResolver(realEstateOwnerSchema),
    });

    useEffect(() => {
        if (realEstateOwner) {
            resetForm(realEstateOwner);
        }
    }, [realEstateOwner, resetForm]);

    const onSubmit = (realEstateOwner: RealEstateOwner) => {
        if (!selectedRealEstateOwnerId) return;
        modification.mutate(realEstateOwner);
    };

    if (isRealEstateOwnerLoading) {
        return <div>ローディング中...</div>;
    }

    if (isRealEstateOwnerError) {
        return <div>データの読み込みに失敗しました。</div>;
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <table>
                <tbody>
                    <tr>
                        <td>
                            <InputLabel
                                htmlFor="realEstateOwnerId"
                                sx={InputLabelStyle}
                            >
                                ID
                            </InputLabel>
                        </td>
                        <td>
                            <TextField
                                id="realEstateOwnerId"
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
                                htmlFor="realEstateOwnerName"
                                sx={InputLabelStyle}
                            >
                                氏名
                            </InputLabel>
                        </td>
                        <td>
                            <TextField
                                id="realEstateOwnerName"
                                variant="outlined"
                                sx={TextFieldStyle}
                                placeholder="氏名を入力してください。"
                                {...register('name')}
                            />
                        </td>
                        <td>
                            <Typography
                                sx={{
                                    fontSize: '14px',
                                    color: '#f70a0aff',
                                }}
                            >
                                {errors.name?.message}
                            </Typography>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <InputLabel
                                htmlFor="realEstateOwnerAddress"
                                sx={InputLabelStyle}
                            >
                                住所
                            </InputLabel>
                        </td>
                        <td>
                            <TextField
                                id="realEstateOwnerAddress"
                                variant="outlined"
                                sx={TextFieldStyle}
                                placeholder="住所を入力してください。"
                                {...register('address')}
                            />
                        </td>
                        <td>
                            <Typography
                                sx={{
                                    fontSize: '14px',
                                    color: '#f70a0aff',
                                }}
                            >
                                {errors.address?.message}
                            </Typography>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <InputLabel
                                htmlFor="realEstateOwnerPhoneNumber"
                                sx={InputLabelStyle}
                            >
                                電話番号
                            </InputLabel>
                        </td>
                        <td>
                            <TextField
                                id="realEstateOwnerPhoneNumber"
                                variant="outlined"
                                sx={TextFieldStyle}
                                placeholder="電話番号を入力してください。"
                                {...register('phoneNumber')}
                            />
                        </td>
                        <td>
                            <Typography
                                sx={{
                                    fontSize: '14px',
                                    color: '#f70a0aff',
                                }}
                            >
                                {errors.phoneNumber?.message}
                            </Typography>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <InputLabel
                                htmlFor="realEstateOwnerFAXNumber"
                                sx={InputLabelStyle}
                            >
                                FAX 番号
                            </InputLabel>
                        </td>
                        <td>
                            <TextField
                                id="realEstateOwnerFAXNumber"
                                variant="outlined"
                                sx={TextFieldStyle}
                                placeholder="FAX 番号を入力してください。"
                                {...register('faxNumber')}
                            />
                        </td>
                        <td></td>
                    </tr>
                    <tr>
                        <td>
                            <InputLabel
                                htmlFor="realEstateOwnerEmail"
                                sx={InputLabelStyle}
                            >
                                メールアドレス
                            </InputLabel>
                        </td>
                        <td>
                            <TextField
                                id="realEstateOwnerEmail"
                                variant="outlined"
                                sx={TextFieldStyle}
                                placeholder="メールアドレスを入力してください。"
                                {...register('emailAddress')}
                            />
                        </td>
                        <td>
                            <Typography
                                sx={{
                                    fontSize: '14px',
                                    color: '#f70a0aff',
                                }}
                            >
                                {errors.emailAddress?.message}
                            </Typography>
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
