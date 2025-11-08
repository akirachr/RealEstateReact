import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { TextField, InputLabel, Button } from '@mui/material';
import { RealEstateOwner } from '../../../interface/realEstateOwner.ts';
import { useRealEstateOwner } from '../hook/useRealEstateOwner.ts';
import {
    InputLabelStyle,
    TextFieldStyle,
    ButtonStyle,
} from '../../../style/style.js';

interface RealEstateOwnerTableProps {
    selectedRealEstateOwnerId: number;
}

export const RealEstateOwnerTable: React.FC<RealEstateOwnerTableProps> = ({
    selectedRealEstateOwnerId,
}) => {
    const {
        register,
        handleSubmit,
        reset: resetForm,
    } = useForm<RealEstateOwner>();

    const {
        realEstateOwner,
        isRealEstateOwnerLoading,
        isRealEstateOwnerError,
        deletion,
    } = useRealEstateOwner(selectedRealEstateOwnerId as number);

    useEffect(() => {
        if (realEstateOwner) {
            resetForm(realEstateOwner);
        }
    }, [realEstateOwner, resetForm]);

    const onSubmit = () => {
        deletion.mutate(selectedRealEstateOwnerId);
    };

    if (isRealEstateOwnerLoading) {
        return <div className="p-4 text-center">ローディング中...</div>;
    }

    if (isRealEstateOwnerError) {
        return (
            <div className="p-4 text-center text-red-500">
                データの読み込みに失敗しました。
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <table>
                <tbody>
                    <tr>
                        <td>
                            <InputLabel sx={InputLabelStyle}>ID</InputLabel>
                        </td>
                        <td>
                            <TextField
                                variant="outlined"
                                sx={{
                                    ...TextFieldStyle,
                                    background: '#E8ECF0',
                                }}
                                {...register('id')}
                                disabled
                            />
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <InputLabel sx={InputLabelStyle}>氏名</InputLabel>
                        </td>
                        <td>
                            <TextField
                                variant="outlined"
                                sx={{
                                    ...TextFieldStyle,
                                    background: '#E8ECF0',
                                }}
                                {...register('name')}
                                disabled
                            />
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <InputLabel sx={InputLabelStyle}>住所</InputLabel>
                        </td>
                        <td>
                            <TextField
                                variant="outlined"
                                sx={{
                                    ...TextFieldStyle,
                                    background: '#E8ECF0',
                                }}
                                {...register('address')}
                                disabled
                            />
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <InputLabel sx={InputLabelStyle}>
                                電話番号
                            </InputLabel>
                        </td>
                        <td>
                            <TextField
                                variant="outlined"
                                sx={{
                                    ...TextFieldStyle,
                                    background: '#E8ECF0',
                                }}
                                {...register('phoneNumber')}
                                disabled
                            />
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <InputLabel sx={InputLabelStyle}>
                                FAX 番号
                            </InputLabel>
                        </td>
                        <td>
                            <TextField
                                variant="outlined"
                                sx={{
                                    ...TextFieldStyle,
                                    background: '#E8ECF0',
                                }}
                                {...register('faxNumber')}
                                disabled
                            />
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <InputLabel sx={InputLabelStyle}>
                                メールアドレス
                            </InputLabel>
                        </td>
                        <td>
                            <TextField
                                variant="outlined"
                                sx={{
                                    ...TextFieldStyle,
                                    background: '#E8ECF0',
                                }}
                                {...register('emailAddress')}
                                disabled
                            />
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
                                削除
                            </Button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </form>
    );
};
