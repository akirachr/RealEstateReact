import { useSearchParams, useNavigate } from 'react-router-dom';
import { InputLabel, Button, Box } from '@mui/material';
import {
    InputLabelStyle,
    ButtonStyle,
} from '../../../style/style.js';

export const RegisterMonthlyStatementForm = () => {
    const navigate = useNavigate();
    const [ searchParams ] = useSearchParams();
    const realEstateId = searchParams.get('realEstateId') ?? '';
    const realEstateName = searchParams.get('realEstateName') ?? '';
    const realEstateOwnerName = searchParams.get('realEstateOwnerName') ?? '';
 
    const goToRegistration = () =>
        navigate(
            `/realestatebusiness/monthlystatement/registration?realEstateId=${encodeURIComponent(realEstateId)}&realEstateName=${encodeURIComponent(realEstateName)}&realEstateOwnerName=${encodeURIComponent(realEstateOwnerName)}`
        );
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
            <Button variant="outlined" onClick={goToRegistration} sx={{...ButtonStyle, width: '300px'}}>
                収支報告書新規登録
            </Button>
        </Box>
    );
};
