import { UserInfo } from "../../../auth/domain/models/user.model";
import { Operator } from "./operators-model";

export interface SalesRequest {
    id?: number;
    dateTime?: string;
    price: number;
    phoneNumber: string;
    description?: string;
    userId?: number;
    userInfo?: UserInfo;
    operatorId?: number;
    operatorInfo?: Operator
}

export interface SalesResponse {
    data: SalesRequest;
}

export interface SalesResponseList {
    data: SalesRequest[];
}

export interface SalesExportResponse {
    data: string;
}