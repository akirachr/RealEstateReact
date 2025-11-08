import * as yup from 'yup';

export const monthlyStatementSchemaBase = yup.object({
    rentMoney: yup
        .mixed<number | ''>()
        .nullable()
        .transform((value, originalValue) =>
            String(originalValue).trim() === '' ? null : value // 空文字列を null に変換
        )
        .label('家賃')
        .required('家賃は必須入力です。'),
    commonAreaCharge: yup
        .mixed<number | ''>()
        .nullable()
        .transform((value, originalValue) =>
            String(originalValue).trim() === '' ? null : value // 空文字列を null に変換
        )
        .label('共益費')
        .required('共益費は必須入力です。'),
    administrationFee: yup
        .mixed<number | ''>()
        .nullable()
        .transform((value, originalValue) =>
            String(originalValue).trim() === '' ? null : value // 空文字列を null に変換
        )
        .label('管理手数料')
        .required('管理手数料は必須入力です。'),
    issueDate: yup
        .mixed<Date | ''>()
        .nullable()
        .transform((value, originalValue) => {
            if (originalValue === '' || originalValue === undefined) {
                return null;
            }
            return value; 
        })
        .label('発行日')
        .required('発行日は必須入力です。'),
});

export const monthlyStatementSchema = monthlyStatementSchemaBase.shape({
    id: yup.number().required(),
});
