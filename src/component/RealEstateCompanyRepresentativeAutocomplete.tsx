import React, { useState, useMemo, useEffect } from 'react';
import { UseFormRegister } from 'react-hook-form';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete';
import {
    RealEstateCompanyRepresentative,
} from '../interface/realEstateCompanyRepresentative.ts';
import { useSearchRealEstateCompanyRepresentatives } from '../hook/useSearchRealEstateCompanyRepresentatives.ts';

interface RealEstateCompanyRepresentativeAutocompleteProps {
    setRealEstateCompanyRepresentative?: (
        newValue: RealEstateCompanyRepresentative | null
    ) => void;
}

export const RealEstateCompanyRepresentativeAutocomplete = ({ 
    setRealEstateCompanyRepresentative,
}: RealEstateCompanyRepresentativeAutocompleteProps) => {
    const [selectedRealEstateCompanyRepresentative, setSelectedRealEstateCompanyRepresentative] = useState<RealEstateCompanyRepresentative | null>(
        null
    );

    const [inputValueLocal, setInputValueLocal] = useState<string>('');

    const [open, setOpen] = useState<boolean>(false);

    const { realEstateCompanyRepresentatives, setInputValue } = useSearchRealEstateCompanyRepresentatives();


    useEffect(() => {
        setSelectedRealEstateCompanyRepresentative(null);
        setInputValueLocal('');
        if (setRealEstateCompanyRepresentative) {
            setRealEstateCompanyRepresentative(null);
        }
    }, [setRealEstateCompanyRepresentative]);


    const ownerOptions: RealEstateCompanyRepresentative[] = useMemo(() => {
        return realEstateCompanyRepresentatives || [];
    }, [realEstateCompanyRepresentatives]);
    
    const filterOptions = createFilterOptions<RealEstateCompanyRepresentative>({
        matchFrom: 'any',
        stringify: (option: RealEstateCompanyRepresentative) =>
            `${option.id} - ${option.name} - ${option.sector}`,
    });
    
    const handleChange = (
        event: React.SyntheticEvent,
        newValue: RealEstateCompanyRepresentative | null
    ) => {
        setSelectedRealEstateCompanyRepresentative(newValue);
        setOpen(false);

        const newIdValue = newValue ? String(newValue.id) : '';
        
        setInputValueLocal(newIdValue);

        if (setRealEstateCompanyRepresentative) {
            if (newValue) {
                setRealEstateCompanyRepresentative(newValue);
            } else {
                setRealEstateCompanyRepresentative(null);
            }
        }
    };
    
    const handleInputChange = (
        event: React.SyntheticEvent,
        newInputValue: string,
        reason: string
    ) => {
        setInputValueLocal(newInputValue);
        
        const isRealEstateOwnerIdSelected = realEstateCompanyRepresentatives?.some(
            (owner) => owner.id.toString() === newInputValue
        );

        if (!isRealEstateOwnerIdSelected) {
            setInputValue(newInputValue);
        }

        if (reason === 'input') {
            setOpen(newInputValue.length > 0);
        }
    };

    const renderOption = (
        props: React.HTMLAttributes<HTMLLIElement>,
        option: RealEstateCompanyRepresentative,
        { inputValue }: { inputValue: string }
    ) => {
        const label = `${option.id} - ${option.name} - ${option.sector}`;
        const optionProps = {
            ...props,
            style: {
                ...props.style,
                fontSize: '14px',
                fontFamily: 'Meiryo',
            },
        };

        if (!inputValue) {
            return <li {...optionProps}>{label}</li>;
        }

        const regex = new RegExp(`(${inputValue})`, 'gi');
        const parts = label.split(regex);

        return (
            <Box component="li" {...optionProps} key={option.id}>
                {parts.map((part, index) => {
                    const isHighlighted =
                        part.toLowerCase() === inputValue.toLowerCase();

                    if (isHighlighted) {
                        return (
                            <strong
                                key={index}
                                style={{
                                    fontWeight: 700,
                                    color: 'primary.main',
                                }}
                            >
                                {part}
                            </strong>
                        );
                    } else {
                        let displayPart = part;

                        displayPart = displayPart.replace(/^(\s+)/, (match) => {
                            return match.replace(/\s/g, '\u00a0');
                        });

                        displayPart = displayPart.replace(/(\s+)$/, (match) => {
                            return match.replace(/\s/g, '\u00a0');
                        });

                        return <span key={index}>{displayPart}</span>;
                    }
                })}
            </Box>
        );
    };

    return (
        <Autocomplete
            disablePortal
            options={ownerOptions}
            value={selectedRealEstateCompanyRepresentative}
            onChange={handleChange}
            inputValue={inputValueLocal}
            onInputChange={handleInputChange}
            open={open}
            onOpen={() => {
                if (inputValueLocal.length > 0 || selectedRealEstateCompanyRepresentative) {
                    setOpen(true);
                }
            }}
            onClose={() => setOpen(false)}
            getOptionLabel={(option) => option ? String(option.id) : ''}
            filterOptions={filterOptions}
            renderOption={renderOption}
            renderInput={(params) => (
                <TextField
                    {...params}
                    id="realEstateOwnerId"
                    sx={{
                        '& .MuiInputBase-root': {
                            height: '25px',
                            padding: '2px 0 0 8px',
                        },
                        '& .MuiInputBase-input': {
                            padding: '0 14px',
                            lineHeight: '25px',
                            fontSize: '14px',
                            fontFamily: 'Meiryo',
                            '&::placeholder': {
                                fontSize: '14px',
                                fontFamily: 'Meiryo',
                                color: '#B0B0B0',
                                opacity: 1,
                            },
                        },
                        background: '#F0F8FF',
                    }}
                    placeholder="名前、住所、または電話番号を入力してください。"
                />
            )}
        />
    );
};