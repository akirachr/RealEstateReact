import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import { yupResolver } from '@hookform/resolvers/yup';
import { TextField, InputLabel, Button, Typography } from '@mui/material';
import { MonthlyStatement } from '../../../interface/monthlyStatement.ts';
import { monthlyStatementSchema } from '../../../validation/monthlyStatement.ts';
import { useMonthlyStatement } from '../hook/useMonthlyStatement.ts';
import {
    InputLabelStyle,
    TextFieldStyle,
    ButtonStyle,
} from '../../../style/style.js';

interface MonthlyStatementTableProps {
    selectedMonthlyStatementId: number | null;
}

export const MonthlyStatementTable: React.FC<MonthlyStatementTableProps> = ({
    selectedMonthlyStatementId,
}) => {
    const [searchParams] = useSearchParams();
    const realEstateId = searchParams.get('realEstateId') ?? '';
    const realEstateName = searchParams.get('realEstateName') ?? '';
    const realEstateOwnerName = searchParams.get('realEstateOwnerName') ?? '';

    const {
        monthlyStatement,
        isMonthlyStatementLoading,
        isMonthlyStatementError,
        modification,
    } = useMonthlyStatement(
        selectedMonthlyStatementId as number,
        realEstateId,
        realEstateName,
        realEstateOwnerName
    );

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset: resetForm,
    } = useForm<MonthlyStatement>({
        defaultValues: monthlyStatement,
        resolver: yupResolver(monthlyStatementSchema),
    });
    
    const formatDateForInput = (
        dateValue: Date | string | null | undefined
    ): string => {
        if (!dateValue) return '';
        const date = new Date(dateValue);
        if (isNaN(date.getTime())) return '';

        // YYYY-MM-DD 形式にフォーマット
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');

        return `${year}-${month}-${day}`;
    };

    useEffect(() => {
        if (monthlyStatement) {
            const formattedStatementForForm = {
                ...monthlyStatement,
                issueDate: formatDateForInput(monthlyStatement.issueDate),
            };
            resetForm(formattedStatementForForm as any);
        }
    }, [monthlyStatement, resetForm]);

    const onSubmit = (monthlyStatement: MonthlyStatement) => {
        if (!selectedMonthlyStatementId) return;
        modification.mutate(monthlyStatement);
    };

    if (isMonthlyStatementLoading) {
        return <div>ローディング中...</div>;
    }

    if (isMonthlyStatementError) {
        return <div>データの読み込みに失敗しました。</div>;
    }

    return (
        <>
            <Typography
                sx={{
                    color: '#3e0de0ff',
                    fontFamily: 'Meiryo',
                    fontSize: '14px',
                    marginTop: '0px',
                    marginLeft: '6px',
                }}
            >
                収支報告書修正
            </Typography>
            <form onSubmit={handleSubmit(onSubmit)}>
                <table>
                    <tbody>
                        <tr>
                            <td>
                                <InputLabel
                                    sx={{
                                        ...InputLabelStyle,
                                        background: '#FFFFFF',
                                    }}
                                >
                                    不動産オーナー名
                                </InputLabel>
                            </td>
                            <td>
                                <InputLabel
                                    sx={{
                                        ...InputLabelStyle,
                                        background: '#FFFFFF',
                                    }}
                                >
                                    {realEstateOwnerName}
                                </InputLabel>
                            </td>
                            <td></td>
                        </tr>
                        <tr>
                            <td>
                                <InputLabel
                                    sx={{
                                        ...InputLabelStyle,
                                        background: '#FFFFFF',
                                    }}
                                >
                                    物件 ID
                                </InputLabel>
                            </td>
                            <td>
                                <InputLabel
                                    sx={{
                                        ...InputLabelStyle,
                                        background: '#FFFFFF',
                                    }}
                                >
                                    {realEstateId}
                                </InputLabel>
                            </td>
                            <td></td>
                        </tr>
                        <tr>
                            <td>
                                <InputLabel
                                    sx={{
                                        ...InputLabelStyle,
                                        background: '#FFFFFF',
                                    }}
                                >
                                    物件名
                                </InputLabel>
                            </td>
                            <td>
                                <InputLabel
                                    sx={{
                                        ...InputLabelStyle,
                                        background: '#FFFFFF',
                                    }}
                                >
                                    {realEstateName}
                                </InputLabel>
                            </td>
                            <td></td>
                        </tr>
                        <tr>
                            <td>
                                <InputLabel
                                    htmlFor="monthlyStatementId"
                                    sx={InputLabelStyle}
                                >
                                    収支報告書 ID
                                </InputLabel>
                            </td>
                            <td>
                                <TextField
                                    id="monthlyStatementId"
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
                                    htmlFor="monthlyStatementRentMoney"
                                    sx={InputLabelStyle}
                                >
                                    家賃
                                </InputLabel>
                            </td>
                            <td>
                                <TextField
                                    id="monthlyStatementRentMoney"
                                    variant="outlined"
                                    sx={TextFieldStyle}
                                    placeholder="家賃を入力してください。"
                                    {...register('rentMoney')}
                                />
                            </td>
                            <td className="error">
                                {errors.rentMoney?.message}
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <InputLabel
                                    htmlFor="monthlyStatementCommonAreaCharge"
                                    sx={InputLabelStyle}
                                >
                                    共益費
                                </InputLabel>
                            </td>
                            <td>
                                <TextField
                                    id="monthlyStatementCommonAreaCharge"
                                    variant="outlined"
                                    sx={TextFieldStyle}
                                    placeholder="共益費を入力してください。"
                                    {...register('commonAreaCharge')}
                                />
                            </td>
                            <td className="error">
                                {errors.commonAreaCharge?.message}
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <InputLabel
                                    htmlFor="monthlyStatementAdministrationFee"
                                    sx={InputLabelStyle}
                                >
                                    管理手数料
                                </InputLabel>
                            </td>
                            <td>
                                <TextField
                                    id="monthlyStatementAdministrationFee"
                                    variant="outlined"
                                    sx={TextFieldStyle}
                                    placeholder="管理手数料を入力してください。"
                                    {...register('administrationFee')}
                                />
                            </td>
                            <td className="error">
                                {errors.administrationFee?.message}
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <InputLabel
                                    htmlFor="realEstateOwnerFAXNumber"
                                    sx={InputLabelStyle}
                                >
                                    発行日
                                </InputLabel>
                            </td>
                            <td>
                                <TextField
                                    type="date"
                                    id="realEstateOwnerFAXNumber"
                                    variant="outlined"
                                    sx={TextFieldStyle}
                                    placeholder="発行日を入力してください。"
                                    {...register('issueDate')}
                                />
                            </td>
                            <td className="error">
                                {errors.issueDate?.message}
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
        </>
    );
};
