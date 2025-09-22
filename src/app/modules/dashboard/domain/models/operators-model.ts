export interface Operator {
    id?: string | number;
    code: string;
    name: string;
    image?: string;
    description?: string;
}

export interface OperatorsList {
    data: Operator[];
}

export interface DataOperator {
    data: Operator;
}