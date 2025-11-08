import { useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { TextField, InputLabel, Button, Typography, Box } from '@mui/material';
import {
    RealEstateOwnerBase,
    setDefaultValuesToRealEstateOwnerBase,
} from '../../../interface/realEstateOwner.ts';
import { useRegisterRealEstateOwner } from '../hook/useRegisterRealEstateOwner.ts';
import { realEstateOwnerSchemaBase } from '../../../validation/realEstateOwner.ts';
import {
    InputLabelStyle,
    TextFieldStyle,
    ButtonStyle,
} from '../../../style/style.js';

export const RegisterRealEstateOwnerForm = () => {
    const [, setSearchParams] = useSearchParams();
    const [message, setMessage] = useState<string>('　');   // setMessage: Dispatch<SetStateAction<string>>
    const [isInputDisabled, setIsInputDisabled] = useState(false);
    const {
        register,               // UseFormRegister<RealEstateOwnerBase>
        handleSubmit,           // UseFormHandleSubmit<RealEstateOwnerBase>
        formState: { errors },  // FieldErrors<RealEstateOwnerBase>
        reset: resetForm,       // UseFormReset<RealEstateOwnerBase>
    } = useForm<RealEstateOwnerBase>({
        defaultValues: setDefaultValuesToRealEstateOwnerBase(),
        resolver: yupResolver(realEstateOwnerSchemaBase),   // Resolver<RealEstateOwnerBase>
    });

    const { mutate: insert, reset: resetInsertion } = useRegisterRealEstateOwner();

    const onSubmit = (realEstateOwnerBase: RealEstateOwnerBase) => {
        setMessage('');
        insert(realEstateOwnerBase, {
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
        resetInsertion();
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
                                    {errors.faxNumber?.message}
                                </Typography>
                            </td>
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
            <div style={{ color: '#fa0707ff', font: 'Meiryo' }}>{message}</div>
        </Box>
    );
};
