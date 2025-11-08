import { Button, Box, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import { UseFormRegister, FieldValues, Path } from 'react-hook-form';
import { ButtonStyle } from '../style/style.js';

interface FileUploadButtonProps<TFieldValues extends FieldValues> {
    register: UseFormRegister<TFieldValues>; 
    disabled: boolean;
    fileValue?: File | null; 
    fieldName: Path<TFieldValues>;
}
const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
});

export const FileUploadButton = <TFieldValues extends FieldValues>({
    register,
    disabled,
    fileValue,
    fieldName,
}: FileUploadButtonProps<TFieldValues>) => {
    const fileName = fileValue
        ? fileValue.name
        : 'ファイルが選択されていません';

    return (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Button
                component="label"
                variant="outlined"
                disabled={disabled}
                htmlFor={fieldName}
                sx={{ ...ButtonStyle, width: 150, fontSize: 14 }}
            >
                ファイルを選択
                <VisuallyHiddenInput
                    type="file"
                    id={fieldName}
                    accept="application/pdf"
                    {...register(fieldName)}
                    disabled={disabled}
                />
            </Button>
            <Box sx={{ ml: 2, flexGrow: 1, minWidth: 0 }}>
                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        mt: 0,
                    }}
                >
                    {fileName}
                </Typography>
            </Box>
        </Box>
    );
};
