import * as yup from 'yup';

const fileRequired = (message: string) => yup.mixed<FileList>()
    .test('is-required', message, (value) => {
        // valueは FileList または null/undefined です。
        // FileListが存在し、かつファイルが1つ以上あることをチェックします。
        return value instanceof FileList && value.length > 0;
    })
    .required(message);

export const realEstateSchemaBase = yup.object({
    realEstateOwnerId: yup
        .string()
        .required('不動産オーナーは必須入力です。'),
    name: yup
        .string()
        .label('名称')
        .required('名称は必須入力です。')
        .trim()
        .transform((value) => value.normalize('NFKC')),
    address: yup
        .string()
        .label('所在地')
        .required('所在地は必須入力です。')
        .trim()
        .transform((value) => value.normalize('NFKC')),
    engagementAgreementFile: yup
        .mixed<FileList>()
        .test(
            'fileSize',
            'ファイルサイズが大きすぎます (最大2MB)',
            (value) => {
                if (value === null || value === undefined) return true;
                if (value.length === 0) return true;
                
                return value[0].size <= 2000000;
            }
        )
        .test('fileType', 'PDFファイルを選択してください', (value) => {
            if (value === null || value === undefined) return true;
            if (value.length === 0) return true;
            return value[0].type === 'application/pdf';
        })
        .required('賃貸借業務管理委任契約書は必須入力です。'),
    estateAgreementFile: yup
        .mixed<FileList>()
        .test(
            'fileSize',
            'ファイルサイズが大きすぎます (最大2MB)',
            (value) => {
                if (value === null || value === undefined) return true;
                if (value.length === 0) return true;
                return value[0].size <= 2000000;
            }
        )
        .test('fileType', 'PDFファイルを選択してください', (value) => {
            if (value === null || value === undefined) return true;
            if (value.length === 0) return true;
            return value[0].type === 'application/pdf';
        })
        .required('建物賃貸借契約書は必須入力です。'),
});
