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
import { RealEstateCompanyRepresentative } from '../../../interface/realEstateCompanyRepresentative';
import {
    InputLabelStyle,
    TextFieldStyle,
    ButtonStyle,
} from '../../../style/style.js';

interface ListRealEstateCompanyRepresentativeTableProps {
    realEstateCompanyRepresentative:
        | RealEstateCompanyRepresentative | null | undefined;
}

export const ListRealEstateCompanyRepresentativeTable = ({
    realEstateCompanyRepresentative,
}: ListRealEstateCompanyRepresentativeTableProps) => {
    const navigate = useNavigate();
    const goToModification = (id: number) =>
        navigate(`/realestatecompanyrepresentative/modification/${id}`);
    const goToDeletion = (id: number) =>
        navigate(`/realestatecompanyrepresentative/deletion/${id}`);

    return (
        <>
            {realEstateCompanyRepresentative && (
                <Accordion>
                    <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls="panel1-content"
                        id="panel1-header"
                    >
                        <Typography
                            component="span"
                            sx={{ fontSize: '14px', fontFamily: 'Meiryo' }}
                        >
                            {realEstateCompanyRepresentative.id} -{' '}
                            {realEstateCompanyRepresentative.name}
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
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
                                            value={
                                                realEstateCompanyRepresentative.name
                                            }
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
                                            htmlFor="realEstateCompanyRepresentativeSector"
                                            sx={InputLabelStyle}
                                        >
                                            住所
                                        </InputLabel>
                                    </td>
                                    <td>
                                        <TextField
                                            id="realEstateCompanyRepresentativeSector"
                                            variant="outlined"
                                            value={
                                                realEstateCompanyRepresentative.sector
                                            }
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
                                            htmlFor="realEstateCompanyRepresentativeEmail"
                                            sx={InputLabelStyle}
                                        >
                                            メールアドレス
                                        </InputLabel>
                                    </td>
                                    <td>
                                        <TextField
                                            id="realEstateCompanyRepresentativeEmail"
                                            variant="outlined"
                                            value={
                                                realEstateCompanyRepresentative.emailAddress
                                            }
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
                            onClick={() =>
                                goToModification(
                                    realEstateCompanyRepresentative.id
                                )
                            }
                        >
                            変更
                        </Button>
                        <Button
                            variant="outlined"
                            sx={ButtonStyle}
                            onClick={() =>
                                goToDeletion(realEstateCompanyRepresentative.id)
                            }
                        >
                            削除
                        </Button>
                    </AccordionActions>
                </Accordion>
            )}
        </>
    );
};
