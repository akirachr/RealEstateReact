import { useSearchParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { TextField, InputLabel, Button, Typography, Box } from '@mui/material';
import {
    MonthlyStatementBase,
    setDefaultValuesToMonthlyStatementBase,
} from '../../../interface/monthlyStatement.ts';
import { useRegisterMonthlyStatement } from '../hook/useRegisterMonthlyStatement.ts';
import { monthlyStatementSchemaBase } from '../../../validation/monthlyStatement.ts';
import {
    InputLabelStyle,
    TextFieldStyle,
    ButtonStyle,
} from '../../../style/style.js';

export const RegisterMonthlyStatementForm = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const realEstateId = searchParams.get('realEstateId') ?? '';
    const realEstateName = searchParams.get('realEstateName') ?? '';
    const realEstateOwnerName = searchParams.get('realEstateOwnerName') ?? '';
    const [isInputDisabled, setIsInputDisabled] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset: resetForm,
    } = useForm<MonthlyStatementBase>({
        defaultValues: setDefaultValuesToMonthlyStatementBase(),
        resolver: yupResolver(monthlyStatementSchemaBase),
    });

    const { mutate, reset: resetMutation } = useRegisterMonthlyStatement();

    const onSubmit = (monthlyStatementBase: MonthlyStatementBase) => {
        mutate(monthlyStatementBase, {
            onSuccess: () => {
                navigate(
                    `/realestatebusiness/monthlystatement?realEstateId=${encodeURIComponent(realEstateId)}&realEstateName=${encodeURIComponent(realEstateName)}&realEstateOwnerName=${encodeURIComponent(realEstateOwnerName)}`
                );
            },
            onError: () => {
            },
        });
        setIsInputDisabled(true);
    };

    const clearForm = () => {
        resetMutation();
        resetForm({});
        setIsInputDisabled(false);
    };

    const onError = () => {};

    return (
        <Box>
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
                    </tr>
                </tbody>
            </table>
            <Typography
                sx={{
                    color: '#3e0de0ff',
                    fontFamily: 'Meiryo',
                    fontSize: '14px',
                    marginTop: '16px',
                    marginLeft: '6px',
                }}
            >
                収支報告書作成
            </Typography>
            <form onSubmit={handleSubmit(onSubmit, onError)}>
                <table>
                    <tbody>
                        <tr>
                            <td>
                                <InputLabel
                                    htmlFor="rentMoney"
                                    sx={InputLabelStyle}
                                >
                                    家賃
                                </InputLabel>
                            </td>
                            <td>
                                <TextField
                                    id="rentMoney"
                                    variant="outlined"
                                    sx={TextFieldStyle}
                                    placeholder="家賃を入力してください。"
                                    {...register('rentMoney')}
                                    autoComplete="off"
                                    disabled={isInputDisabled}
                                />
                            </td>
                            <td>
                                <Typography
                                    sx={{
                                        fontSize: '14px',
                                        color: '#f70a0aff',
                                    }}
                                >
                                    {errors.rentMoney?.message}
                                </Typography>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <InputLabel
                                    htmlFor="commonAreaCharge"
                                    sx={InputLabelStyle}
                                >
                                    共益費
                                </InputLabel>
                            </td>
                            <td>
                                <TextField
                                    id="commonAreaCharge"
                                    variant="outlined"
                                    sx={TextFieldStyle}
                                    placeholder="共益費を入力してください。"
                                    {...register('commonAreaCharge')}
                                    autoComplete="off"
                                    disabled={isInputDisabled}
                                />
                            </td>
                            <td>
                                <Typography
                                    sx={{
                                        fontSize: '14px',
                                        color: '#f70a0aff',
                                    }}
                                >
                                    {errors.commonAreaCharge?.message}
                                </Typography>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <InputLabel
                                    htmlFor="administrationFee"
                                    sx={InputLabelStyle}
                                >
                                    管理手数料
                                </InputLabel>
                            </td>
                            <td>
                                <TextField
                                    id="administrationFee"
                                    variant="outlined"
                                    sx={TextFieldStyle}
                                    placeholder="管理手数料を入力してください。"
                                    {...register('administrationFee')}
                                    autoComplete="off"
                                    disabled={isInputDisabled}
                                />
                            </td>
                            <td>
                                <Typography
                                    sx={{
                                        fontSize: '14px',
                                        color: '#f70a0aff',
                                    }}
                                >
                                    {errors.administrationFee?.message}
                                </Typography>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <InputLabel
                                    htmlFor="issueDate"
                                    sx={InputLabelStyle}
                                >
                                    発行日
                                </InputLabel>
                            </td>
                            <td>
                                <TextField
                                    type="date"
                                    id="issueDate"
                                    variant="outlined"
                                    sx={TextFieldStyle}
                                    placeholder="発行日を入力してください。"
                                    {...register('issueDate')}
                                    disabled={isInputDisabled}
                                />
                            </td>
                            <td>
                                <Typography
                                    sx={{
                                        fontSize: '14px',
                                        color: '#f70a0aff',
                                    }}
                                >
                                    {errors.issueDate?.message}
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
                                    disabled={isInputDisabled}
                                >
                                    作成
                                </Button>
                                <Button
                                    variant="outlined"
                                    sx={ButtonStyle}
                                    onClick={clearForm}
                                >
                                    クリア
                                </Button>
                            </td>
                            <td className="error"></td>
                        </tr>
                    </tbody>
                </table>
            </form>
        </Box>
    );
};
