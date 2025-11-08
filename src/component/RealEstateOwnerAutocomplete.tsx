import React, { useState, useMemo, useEffect } from 'react';
import { UseFormRegister } from 'react-hook-form';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete';
import {
    RealEstateOwner,
} from '../interface/realEstateOwner.ts';
import { RealEstateBase } from '../interface/realEstate.ts';
import { useSearchRealEstateOwners } from '../hook/useSearchRealEstateOwners.ts';

interface RealEstateOwnerAutocompleteProps {
    setRealEstateOwner?: (
        newValue: RealEstateOwner | null
    ) => void;
    register?: UseFormRegister<RealEstateBase>;
    setSelectedRealEstateOwnerId?: (
        newValue: number | undefined
    ) => void;
    setSelectedRealEstateOwnerName?: (
        newValue: string
    ) => void;
    resetTrigger?: boolean;
}

export const RealEstateOwnerAutocomplete = ({ 
    setRealEstateOwner, 
    register, 
    setSelectedRealEstateOwnerId,
    setSelectedRealEstateOwnerName,
    resetTrigger
}: RealEstateOwnerAutocompleteProps) => {
    const [selectedRealEstateOwner, setSelectedRealEstateOwner] = useState<RealEstateOwner | null>(
        null
    );

    const [inputValueLocal, setInputValueLocal] = useState<string>('');

    const [open, setOpen] = useState<boolean>(false);

    const { realEstateOwners, setInputValue } = useSearchRealEstateOwners();

    useEffect(() => {
        if(setSelectedRealEstateOwnerId) {
            if (!inputValueLocal) {
                setSelectedRealEstateOwnerId(undefined);
                return;
            }

            const foundRealEstateOwner = realEstateOwners?.find(
                (owner) => owner.id.toString() === inputValueLocal
            );

            if (foundRealEstateOwner) {
                setSelectedRealEstateOwnerId(foundRealEstateOwner.id);
            } else {
                setSelectedRealEstateOwnerId(undefined);
            }
        }
    }, [inputValueLocal, realEstateOwners, setSelectedRealEstateOwnerId]);

    useEffect(() => {
        setSelectedRealEstateOwner(null);
        setInputValueLocal('');
        if (setRealEstateOwner) {
             setRealEstateOwner(null);
        }
        if (setSelectedRealEstateOwnerId) {
             setSelectedRealEstateOwnerId(undefined);
        }
    }, [resetTrigger, setRealEstateOwner, setSelectedRealEstateOwnerId]);

    useEffect(() => {
        if( setSelectedRealEstateOwnerId && setSelectedRealEstateOwnerName ) {
            if (!inputValueLocal) {
                setSelectedRealEstateOwnerId(undefined);
                setSelectedRealEstateOwnerName('');
                return;
            }

            const foundRealEstateOwner = realEstateOwners?.find(
                (realEstateOwner) => realEstateOwner.id.toString() === inputValueLocal
            );

            if (foundRealEstateOwner) {
                setSelectedRealEstateOwnerId(foundRealEstateOwner.id);
                setSelectedRealEstateOwnerName(foundRealEstateOwner.name);
            } else {
                setSelectedRealEstateOwnerId(undefined);
                setSelectedRealEstateOwnerName('');
            }
        }
    }, [
        inputValueLocal,
        realEstateOwners,
        setSelectedRealEstateOwnerId,
        setSelectedRealEstateOwnerName,
    ]);

    const ownerOptions: RealEstateOwner[] = useMemo(() => {
        return realEstateOwners || [];
    }, [realEstateOwners]);
    
    const filterOptions = createFilterOptions<RealEstateOwner>({
        matchFrom: 'any',
        stringify: (option: RealEstateOwner) =>
            `${option.id} - ${option.name} - ${option.address} - ${option.phoneNumber}`,
    });
    
    const handleChange = (
        event: React.SyntheticEvent,
        newValue: RealEstateOwner | null
    ) => {
        setSelectedRealEstateOwner(newValue);
        setOpen(false);

        const newIdValue = newValue ? String(newValue.id) : '';
        
        setInputValueLocal(newIdValue);

        if (setRealEstateOwner) {
            if (newValue) {
                setRealEstateOwner(newValue);
            } else {
                setRealEstateOwner(null);
            }
        }
    };
    
    const handleInputChange = (
        event: React.SyntheticEvent,
        newInputValue: string,
        reason: string
    ) => {
        setInputValueLocal(newInputValue);
        
        const isRealEstateOwnerIdSelected = realEstateOwners?.some(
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
        option: RealEstateOwner,
        { inputValue }: { inputValue: string }
    ) => {
        const label = `${option.id} - ${option.name} - ${option.address} - ${option.phoneNumber}`;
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

    const registerProps = register ? register('realEstateOwnerId') : {};

    return (
        <Autocomplete
            disablePortal
            options={ownerOptions}
            value={selectedRealEstateOwner}
            onChange={handleChange}
            inputValue={inputValueLocal}
            onInputChange={handleInputChange}
            open={open}
            onOpen={() => {
                if (inputValueLocal.length > 0 || selectedRealEstateOwner) {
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
                    {...registerProps}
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