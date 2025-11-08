import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { TextField, InputLabel, Button } from '@mui/material';
import { RealEstate } from '../../../interface/realEstate.ts';
import { useRealEstate } from '../hook/useRealEstate.ts';
import {
    InputLabelStyle,
    TextFieldStyle,
    ButtonStyle,
} from '../../../style/style.js';

interface RealEstateTableProps {
    selectedRealEstateId: number | null;
}

export const RealEstateTable: React.FC<RealEstateTableProps> = ({
    selectedRealEstateId,
}) => {
    const { realEstate, isRealEstateLoading, isRealEstateError, modification } =
        useRealEstate(selectedRealEstateId as number);

    const {
        register,
        handleSubmit,
        reset: resetForm,
        formState: { errors },
    } = useForm<RealEstate>();

    useEffect(() => {
        if (realEstate) {
            resetForm(realEstate);
        }
    }, [realEstate, resetForm]);

    const onSubmit = async (realEstate: RealEstate) => {
        if (!selectedRealEstateId) return;
        modification.mutate(realEstate);
    };

    if (isRealEstateLoading) {
        return <div>ローディング中...</div>;
    }

    if (isRealEstateError) {
        return <div>データの読み込みに失敗しました。</div>;
    }
    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)}>
                <table>
                    <tbody>
                        <tr>
                            <td>
                                <InputLabel
                                    htmlFor="realEstateId"
                                    sx={InputLabelStyle}
                                >
                                    物件 ID
                                </InputLabel>
                            </td>
                            <td>
                                <TextField
                                    id="realEstateId"
                                    variant="outlined"
                                    sx={TextFieldStyle}
                                    {...register('id')}
                                    disabled={true}
                                />
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <InputLabel
                                    htmlFor="realEstateName"
                                    sx={InputLabelStyle}
                                >
                                    名称
                                </InputLabel>
                            </td>
                            <td>
                                <TextField
                                    id="realEstateName"
                                    variant="outlined"
                                    placeholder="名称を入力して下さい。"
                                    sx={TextFieldStyle}
                                    {...register('name')}
                                />
                                {errors.name && (
                                    <span style={{ color: 'red' }}>
                                        {errors.name.message}
                                    </span>
                                )}
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <InputLabel
                                    htmlFor="realEstateAddress"
                                    sx={InputLabelStyle}
                                >
                                    所在地
                                </InputLabel>
                            </td>
                            <td>
                                <TextField
                                    id="realEstateAddress"
                                    variant="outlined"
                                    placeholder="所在地を入力して下さい。"
                                    sx={TextFieldStyle}
                                    {...register('address')}
                                />
                                {errors.address && (
                                    <span style={{ color: 'red' }}>
                                        {errors.address.message}
                                    </span>
                                )}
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
                        </tr>
                    </tbody>
                </table>
            </form>
        </>
    );
};
