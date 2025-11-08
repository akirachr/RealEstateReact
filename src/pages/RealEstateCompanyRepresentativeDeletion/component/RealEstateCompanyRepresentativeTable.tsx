import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { TextField, InputLabel, Button } from '@mui/material';
import { RealEstateCompanyRepresentative } from '../../../interface/realEstateCompanyRepresentative.ts';
import { useRealEstateCompanyRepresentative } from '../hook/useRealEstateCompanyRepresentative.ts';
import {
    InputLabelStyle,
    TextFieldStyle,
    ButtonStyle,
} from '../../../style/style.js';

interface RealEstateCompanyRepresentativeTableProps {
    selectedRealEstateCompanyRepresentativeId: number;
}

export const RealEstateCompanyRepresentativeTable: React.FC<
    RealEstateCompanyRepresentativeTableProps
> = ({ selectedRealEstateCompanyRepresentativeId }) => {
    const {
        register,
        handleSubmit,
        reset: resetForm,
    } = useForm<RealEstateCompanyRepresentative>();

    const {
        realEstateCompanyRepresentative,
        isRealEstateCompanyRepresentativeLoading,
        isRealEstateCompanyRepresentativeError,
        deletion,
    } = useRealEstateCompanyRepresentative(
        selectedRealEstateCompanyRepresentativeId as number
    );

    useEffect(() => {
        if (realEstateCompanyRepresentative) {
            resetForm(realEstateCompanyRepresentative);
        }
    }, [realEstateCompanyRepresentative, resetForm]);

    const onSubmit = () => {
        deletion.mutate(selectedRealEstateCompanyRepresentativeId);
    };

    if (isRealEstateCompanyRepresentativeLoading) {
        return <div className="p-4 text-center">ローディング中...</div>;
    }

    if (isRealEstateCompanyRepresentativeError) {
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
                            <InputLabel sx={InputLabelStyle}>部署</InputLabel>
                        </td>
                        <td>
                            <TextField
                                variant="outlined"
                                sx={{
                                    ...TextFieldStyle,
                                    background: '#E8ECF0',
                                }}
                                {...register('sector')}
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
