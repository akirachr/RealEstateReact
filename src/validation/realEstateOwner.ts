import * as yup from 'yup';

export const realEstateOwnerSchemaBase = yup.object({
    name: yup
        .string()
        .label('氏名')
        .required('氏名は必須入力です。')
        .trim()
        .transform((value) => value.normalize('NFKC')),
    address: yup
        .string()
        .label('住所')
        .required('住所は必須入力です。')
        .trim()
        .transform((value) => value.normalize('NFKC')),
    phoneNumber: yup
        .string()
        .label('電話番号')
        .required('電話番号は必須入力です。')
        .trim()
        .transform((value) => value.normalize('NFKC')),
    emailAddress: yup
        .string()
        .label('メールアドレス')
        .required('メールアドレスは必須入力です。')
        .email('メールアドレスの形式が不正です。'),
});

export const realEstateOwnerSchema = realEstateOwnerSchemaBase.shape({
    id: yup.number().required(),
});
