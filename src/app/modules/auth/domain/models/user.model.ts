export interface UserInfo {
    id?: number;
    email: string;
    names: string;
    address: string;
    documentType: string;
    phone: string;
    documentNumber: string;
    lastNames?: string;
    image?: string;
    userId?: number;
}

export interface UserInfoResponse {
    data: UserInfo[];
}