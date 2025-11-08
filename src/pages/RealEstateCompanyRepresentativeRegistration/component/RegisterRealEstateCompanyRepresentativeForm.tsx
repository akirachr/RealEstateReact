import { useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import { useForm, FieldErrors } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { TextField, InputLabel, Button, Typography, Box } from '@mui/material';
import {
    RealEstateCompanyRepresentativeBase,
    setDefaultValuesToRealEstateCompanyRepresentativeBase,
} from '../../../interface/realEstateCompanyRepresentative.ts';
import { useRegisterRealEstateCompanyRepresentative } from '../hook/useRegisterRealEstateCompanyRepresentative.ts';
import { realEstateCompanyRepresentativeSchemaBase } from '../../../validation/realEstateCompanyRepresentative.ts';
import {
    InputLabelStyle,
    TextFieldStyle,
    ButtonStyle,
} from '../../../style/style.js';

export const RegisterRealEstateCompanyRepresentativeForm = () => {
    const [, setSearchParams] = useSearchParams();
    const [message, setMessage] = useState<string>('　');
    const [isInputDisabled, setIsInputDisabled] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset: resetForm,
    } = useForm<RealEstateCompanyRepresentativeBase>({
        defaultValues: setDefaultValuesToRealEstateCompanyRepresentativeBase(),
        resolver: yupResolver(realEstateCompanyRepresentativeSchemaBase),
    });

    const { mutate, reset: resetMutation } =
        useRegisterRealEstateCompanyRepresentative();

    const onSubmit = (
        realEstateCompanyRepresentativeBase: RealEstateCompanyRepresentativeBase
    ) => {
        setMessage('');
        mutate(realEstateCompanyRepresentativeBase, {
            onSuccess: (response) => {
                setMessage(response);
                setSearchParams({ page: '1' });
            },
            onError: () => {
                setMessage('登録に失敗しました。');
            },
        });
        setIsInputDisabled(true);
    };

    const clearForm = () => {
        resetMutation();
        resetForm();
        setMessage('');
        setIsInputDisabled(false);
    };

    const onError = () => {};

    return (
        <Box>
            <form onSubmit={handleSubmit(onSubmit, onError)}>
                <table>
                    <tbody>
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
                                    {errors.name?.message}
                                </Typography>
                            </td>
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
                                    {errors.sector?.message}
                                </Typography>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <InputLabel
                                    htmlFor="realEstateCompanyRepresentativeEmailAddress"
                                    sx={InputLabelStyle}
                                >
                                    メールアドレス
                                </InputLabel>
                            </td>
                            <td>
                                <TextField
                                    id="realEstateCompanyRepresentativeEmailAddress"
                                    variant="outlined"
                                    sx={TextFieldStyle}
                                    placeholder="メールアドレスを入力してください。"
                                    {...register('emailAddress')}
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
            <div className="error">{message}</div>
        </Box>
    );
};
