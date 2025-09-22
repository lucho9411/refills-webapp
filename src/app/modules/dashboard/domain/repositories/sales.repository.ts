import { Observable } from "rxjs";
import { SalesExportResponse, SalesRequest, SalesResponse, SalesResponseList } from "../models/sales-model";

export abstract class SalesRepository {
    abstract createSale(payload: SalesRequest): Observable<SalesResponse>;
    abstract findAllSales(): Observable<SalesResponseList>;
    abstract findByUserSales(email: string): Observable<SalesResponseList>;
    abstract findByOperatorSales(code: string): Observable<SalesResponseList>; 
    abstract exportSales(): Observable<SalesExportResponse>;
}