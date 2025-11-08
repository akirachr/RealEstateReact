import { InputLabel } from '@mui/material';
import { RealEstate } from '../../../interface/realEstate.ts';
import { InputLabelStyle } from '../../../style/style.js';

interface ListRealEstateTableProps {
    realEstate: RealEstate | undefined;
}

export default function ListRealEstateTable( {realEstate}: ListRealEstateTableProps ) {
    return (
        <>
            {realEstate && (
                <table>
                    <tbody>
                        <tr>
                            <td>
                                <InputLabel sx={InputLabelStyle}>
                                    オーナー名
                                </InputLabel>
                            </td>
                            <td>
                                <InputLabel
                                    sx={{ ...InputLabelStyle, width: 500 }}
                                >
                                    {realEstate.realEstateOwner.name}
                                </InputLabel>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <InputLabel sx={InputLabelStyle}>
                                    物件 ID
                                </InputLabel>
                            </td>
                            <td>
                                <InputLabel
                                    sx={{ ...InputLabelStyle, width: 500 }}
                                >
                                    {realEstate.id}
                                </InputLabel>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <InputLabel sx={InputLabelStyle}>
                                    名称
                                </InputLabel>
                            </td>
                            <td>
                                <InputLabel
                                    sx={{ ...InputLabelStyle, width: 500 }}
                                >
                                    {realEstate.name}
                                </InputLabel>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <InputLabel sx={InputLabelStyle}>
                                    所在地
                                </InputLabel>
                            </td>
                            <td>
                                <InputLabel
                                    sx={{ ...InputLabelStyle, width: 500 }}
                                >
                                    {realEstate.address}
                                </InputLabel>
                            </td>
                        </tr>
                        {realEstate.engagementAgreementName && (
                            <tr>
                                <td>
                                    <InputLabel sx={InputLabelStyle}>
                                        賃貸借業務管理委任契約書
                                    </InputLabel>
                                </td>
                                <td>
                                    <InputLabel
                                        sx={{ ...InputLabelStyle, width: 500 }}
                                    >
                                        {realEstate.engagementAgreementName}
                                    </InputLabel>
                                </td>
                            </tr>
                        )}
                        {realEstate.estateAgreementName && (
                            <tr>
                                <td>
                                    <InputLabel sx={InputLabelStyle}>
                                        建物賃貸借契約書
                                    </InputLabel>
                                </td>
                                <td>
                                    <InputLabel
                                        sx={{ ...InputLabelStyle, width: 500 }}
                                    >
                                        {realEstate.estateAgreementName}
                                    </InputLabel>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            )}
        </>
    );
}
