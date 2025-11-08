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
import { useFetchRealEstates } from '../hook/useFetchRealEstates.ts';
import {
    InputLabelStyle,
    TextFieldStyle,
    ButtonStyle,
} from '../../../style/style.js';

interface ListRealEstateTableProps {
    selectedRealEstateOwnerId: number | undefined;
    selectedRealEstateOwnerName: string;
}

export default function ListRealEstateTable({
    selectedRealEstateOwnerId,
    selectedRealEstateOwnerName,
}: ListRealEstateTableProps) {
    const navigate = useNavigate();

    const goToMonthlyStatement = (
        realEstateId: number,
        realEstateName: string,
        realEstateOwnerName: string
    ) =>
        navigate(
            `/realestatebusiness/monthlystatement?realEstateId=${encodeURIComponent(realEstateId)}&realEstateName=${encodeURIComponent(realEstateName)}&realEstateOwnerName=${encodeURIComponent(realEstateOwnerName)}`
        );

    const { realEstates } = useFetchRealEstates(selectedRealEstateOwnerId);

    const handleEngagementAgreementButtonClick = (
        realEstateId: number
    ): void => {
        const pdfUrl = `http://localhost:8080/RealEstate/realestate/${realEstateId}/engagementAgreement`;
        window.open(pdfUrl, '_blank');
    };

    const handleEstateAgreementButtonClick = (realEstateId: number): void => {
        const pdfUrl = `http://localhost:8080/RealEstate/realestate/${realEstateId}/estateAgreement`;
        window.open(pdfUrl, '_blank');
    };

    return (
        <>
            <Typography
                sx={{ color:'#0000EE', fontSize: '14px', fontFamily: 'Meiryo', padding: '16px 0px 0px 0px', }}
            >
                オーナー様物件一覧
            </Typography>
            {realEstates.map((realEstate) => (
                <Accordion
                    key={realEstate.id}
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
                            {realEstate.id} - {realEstate.name}
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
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
                                            id="realEstateOwnerName"
                                            variant="outlined"
                                            value={realEstate.id}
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
                                            value={realEstate.name}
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
                                            htmlFor="realEstateAddress"
                                            sx={InputLabelStyle}
                                        >
                                            住所
                                        </InputLabel>
                                    </td>
                                    <td>
                                        <TextField
                                            id="realEstateAddress"
                                            variant="outlined"
                                            value={realEstate.address}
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
                                            htmlFor="realEstateEngagementAgreementFile"
                                            sx={InputLabelStyle}
                                        >
                                            賃貸借業務管理委任契約書
                                        </InputLabel>
                                    </td>
                                    <td>
                                        <Button
                                            type="submit"
                                            variant="outlined"
                                            sx={ButtonStyle}
                                            onClick={() =>
                                                handleEngagementAgreementButtonClick(
                                                    realEstate.id
                                                )
                                            }
                                        >
                                            表示
                                        </Button>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <InputLabel
                                            htmlFor="realEstateEstateAgreement"
                                            sx={InputLabelStyle}
                                        >
                                            建物賃貸借契約書
                                        </InputLabel>
                                    </td>
                                    <td>
                                        <Button
                                            type="submit"
                                            variant="outlined"
                                            sx={ButtonStyle}
                                            onClick={() =>
                                                handleEstateAgreementButtonClick(
                                                    realEstate.id
                                                )
                                            }
                                        >
                                            表示
                                        </Button>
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
                            onClick={() =>
                                goToMonthlyStatement(
                                    realEstate.id,
                                    realEstate.name,
                                    selectedRealEstateOwnerName
                                )
                            }
                        >
                            収支報告書
                        </Button>
                    </AccordionActions>
                </Accordion>
            ))}
        </>
    );
}
