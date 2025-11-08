import { useNavigate } from 'react-router-dom';
import {
    InputLabel,
    TextField,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    AccordionActions,
    Typography,
    Button,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { RealEstateOwner } from '../../../interface/realEstateOwner';
import {
    InputLabelStyle,
    TextFieldStyle,
    ButtonStyle,
} from '../../../style/style.js';

interface ListRealEstateOwnerTableProps {
    realEstateOwner: RealEstateOwner | null | undefined;
}

export const ListRealEstateOwnerTable = ({
    realEstateOwner,
}: ListRealEstateOwnerTableProps) => {
    const navigate = useNavigate();
    const goToModification = (id: number) =>
        navigate(`/realestateowner/modification/${id}`);
    const goToDeletion = (id: number) =>
        navigate(`/realestateowner/deletion/${id}`);

    return (
        <>
            <Typography
                sx={{ color:'#0000EE', fontSize: '14px', fontFamily: 'Meiryo', padding: '16px 0px 0px 0px', }}
            >
                検索結果
            </Typography>
            {realEstateOwner && (
                <Accordion
                    sx={{
                        border: '1px solid',
                        borderColor: '#c0c0c0',
                        borderRadius: '4px',
                    }}
                >
                    <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls="panel1-content"
                        id="panel1-header"
                        sx={{
                            height: '25px',
                            minHeight: '25px !important',
                            padding: '0 8px',
                            '& .MuiAccordionSummary-content': {
                                margin: '0',
                            },
                        }}
                    >
                        <Typography
                            component="span"
                            sx={{ fontSize: '14px', fontFamily: 'Meiryo' }}
                        >
                            {realEstateOwner.id} - {realEstateOwner.name}
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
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
                                            value={realEstateOwner.name}
                                            sx={{
                                                ...TextFieldStyle,
                                                background: '#E8ECF0',
                                            }}
                                            disabled
                                        />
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
                                            value={realEstateOwner.address}
                                            sx={{
                                                ...TextFieldStyle,
                                                background: '#E8ECF0',
                                            }}
                                            disabled
                                        />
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
                                            value={realEstateOwner.phoneNumber}
                                            sx={{
                                                ...TextFieldStyle,
                                                background: '#E8ECF0',
                                            }}
                                            disabled
                                        />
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
                                            value={realEstateOwner.faxNumber}
                                            sx={{
                                                ...TextFieldStyle,
                                                background: '#E8ECF0',
                                            }}
                                            disabled
                                        />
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
                                            value={realEstateOwner.emailAddress}
                                            sx={{
                                                ...TextFieldStyle,
                                                background: '#E8ECF0',
                                            }}
                                            disabled
                                        />
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </AccordionDetails>
                    <AccordionActions>
                        <Button
                            type="submit"
                            variant="outlined"
                            sx={ButtonStyle}
                            onClick={() => goToModification(realEstateOwner.id)}
                        >
                            変更
                        </Button>
                        <Button
                            variant="outlined"
                            sx={ButtonStyle}
                            onClick={() => goToDeletion(realEstateOwner.id)}
                        >
                            削除
                        </Button>
                    </AccordionActions>
                </Accordion>
            )}
        </>
    );
};
