import * as yup from 'yup';

export const realEstateCompanyRepresentativeSchemaBase = yup.object({
    name: yup
        .string()
        .label('氏名')
        .required('氏名は必須入力です。')
        .trim()
        .transform((value) => value.normalize('NFKC')),
    sector: yup
        .string()
        .label('部署')
        .required('部署は必須入力です。')
        .trim()
        .transform((value) => value.normalize('NFKC')),
    emailAddress: yup
        .string()
        .label('メールアドレス')
        .required('メールアドレスは必須入力です。')
        .email('メールアドレスの形式が不正です。'),
});

export const realEstateCompanyRepresentativeSchema = realEstateCompanyRepresentativeSchemaBase.shape({
    id: yup.number().required(),
});
