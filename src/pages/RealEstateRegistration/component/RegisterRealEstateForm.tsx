import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useState } from 'react';
import {
    TextField,
    InputLabel,
    Button,
    Typography,
} from '@mui/material';
import {
    InputLabelStyle,
    TextFieldStyle,
    ButtonStyle,
} from '../../../style/style.js';
import { FileUploadButton } from '../../../component/FileUploadButton.tsx';
import { realEstateSchemaBase } from '../../../validation/realEstate.ts';
import { RealEstate, RealEstateBase } from '../../../interface/realEstate.ts';
import { RealEstateOwnerAutocomplete } from '../../../component/RealEstateOwnerAutocomplete.tsx';
import { useRegisterRealEstate } from '../hook/useRegisterRealEstate.ts';

interface RegisterRealEstateFormProps {
    setRealEstate: React.Dispatch<
        React.SetStateAction<RealEstate | undefined>
    >;
}

export default function RegisterRealEstateForm({
    setRealEstate,
}: RegisterRealEstateFormProps) {
    const [message, setMessage] = useState('');
    const [flag, setFlag] = useState(false);
    const [resetAutocomplete, setResetAutocomplete] = useState(false);

    const {
        register,
        handleSubmit,
        reset: resetForm,
        watch,
        formState: { errors },
    } = useForm<RealEstateBase>({
        defaultValues: {
            realEstateOwnerId: '',
            name: '',
            address: '',
        },
        resolver: yupResolver(realEstateSchemaBase),
    });

    const string =
        '上記内容を送信いたしました。別の案件を送信する場合は、クリアボタンを押下してください。';

    const { mutate: insert, reset: resetMutation } = useRegisterRealEstate();

    const clear = () => {
        setFlag(false);
        setMessage('');
        setRealEstate(undefined);
        resetForm();
        resetMutation();
        setResetAutocomplete((prev) => !prev);
    };

    const onSubmit = async (realEstateBase: RealEstateBase) => {
        const formData = new FormData();
        formData.append('realEstateOwnerId', realEstateBase.realEstateOwnerId);
        formData.append('name', realEstateBase.name);
        formData.append('address', realEstateBase.address);
        if (
            realEstateBase.engagementAgreementFile &&
            realEstateBase.engagementAgreementFile.length > 0
        ) {
            formData.append(
                'engagementAgreementFile',
                realEstateBase.engagementAgreementFile[0]
            );
        }
        if (
            realEstateBase.estateAgreementFile &&
            realEstateBase.estateAgreementFile.length > 0
        ) {
            formData.append(
                'estateAgreementFile',
                realEstateBase.estateAgreementFile[0]
            );
        }
        insert(formData, {
            onSuccess: (response) => {
                setMessage(string);
                setFlag(true);
                setRealEstate(response);
            },
            onError: () => {
                setMessage('登録に失敗しました。');
            },
        });
    };

    const onError = () => {};

    const selectedEngagementFile = watch('engagementAgreementFile');
    const selectedEstateFile = watch('estateAgreementFile');

    return (
        <>
            <form onSubmit={handleSubmit(onSubmit, onError)}>
                <table>
                    <tbody>
                        <tr>
                            <td>
                                <InputLabel
                                    htmlFor="realEstateOwnerId"
                                    sx={InputLabelStyle}
                                >
                                    不動産オーナー ID
                                </InputLabel>
                            </td>
                            <td>
                                <RealEstateOwnerAutocomplete
                                    register={register}
                                    resetTrigger={resetAutocomplete}
                                />
                            </td>
                            <td>
                                <Typography
                                    sx={{
                                        fontSize: '14px',
                                        color: '#f70a0aff',
                                    }}
                                >
                                    {errors.realEstateOwnerId?.message}
                                </Typography>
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
                                    disabled={flag}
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
                                    disabled={flag}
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
                                    htmlFor="engagementAgreementFile"
                                    sx={InputLabelStyle}
                                >
                                    賃貸借業務管理委任契約書
                                </InputLabel>
                            </td>
                            <td>
                                <FileUploadButton
                                    register={register}
                                    disabled={flag}
                                    fieldName="engagementAgreementFile"
                                    fileValue={
                                        selectedEngagementFile
                                            ? selectedEngagementFile[0]
                                            : null
                                    }
                                />
                            </td>
                            <td className="error"></td>
                        </tr>
                        <tr>
                            <td>
                                <InputLabel
                                    htmlFor="estateAgreementFile"
                                    sx={InputLabelStyle}
                                >
                                    建物賃貸借契約書
                                </InputLabel>
                            </td>
                            <td>
                                <FileUploadButton
                                    register={register}
                                    disabled={flag}
                                    fieldName="estateAgreementFile"
                                    fileValue={
                                        selectedEstateFile
                                            ? selectedEstateFile[0]
                                            : null
                                    }
                                />
                            </td>
                            <td className="error"></td>
                        </tr>
                        <tr>
                            <td></td>
                            <td>
                                <Button
                                    type="submit"
                                    variant="outlined"
                                    sx={ButtonStyle}
                                    disabled={flag}
                                >
                                    作成
                                </Button>
                                <Button
                                    variant="outlined"
                                    sx={ButtonStyle}
                                    onClick={clear}
                                >
                                    クリア
                                </Button>
                            </td>
                            <td className="error"></td>
                        </tr>
                    </tbody>
                </table>
            </form>
            <p style={{ color: '#fa0707ff', font: 'Meiryo' }}>{message}</p>
        </>
    );
}
