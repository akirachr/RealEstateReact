export interface MonthlyStatementBase {
    rentMoney: number | '';
    commonAreaCharge: number | '';
    administrationFee: number | '';
    issueDate: Date | '';
}

export interface MonthlyStatement extends MonthlyStatementBase {
    id: number;
}

export interface MonthlyStatementPage {
    monthlyStatements: MonthlyStatement[];
    totalPages: number;
}

export const setDefaultValuesToMonthlyStatementBase =
    (): MonthlyStatementBase => ({
        rentMoney: '',
        commonAreaCharge: '',
        administrationFee: '',
        issueDate: '',
    });