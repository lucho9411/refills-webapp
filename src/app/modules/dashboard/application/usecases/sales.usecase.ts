import { Injectable } from "@angular/core";
import { SalesRepository } from "../../domain/repositories/sales.repository";
import { SalesExportResponse, SalesRequest, SalesResponse, SalesResponseList } from "../../domain/models/sales-model";
import { Observable } from "rxjs";

@Injectable({ providedIn: 'root' })
export class CreateSaleUseCase {
  constructor(private repository: SalesRepository) {}

  execute(payload: SalesRequest): Observable<SalesResponse> {
    return this.repository.createSale(payload);
  }
}

@Injectable({ providedIn: 'root' })
export class FindAllSalesUseCase {
  constructor(private repository: SalesRepository) {}

  execute(): Observable<SalesResponseList> {
    return this.repository.findAllSales();
  }
}

@Injectable({ providedIn: 'root' })
export class FindByUserSalesUseCase {
  constructor(private repository: SalesRepository) {}

  execute(email: string): Observable<SalesResponseList> {
    return this.repository.findByUserSales(email);
  }
}

@Injectable({ providedIn: 'root' })
export class FindByOperatorSalesUseCase {
  constructor(private repository: SalesRepository) {}

  execute(code: string): Observable<SalesResponseList> {
    return this.repository.findByOperatorSales(code);
  }
}

@Injectable({ providedIn: 'root' })
export class ExportSalesUseCase {
  constructor(private repository: SalesRepository) {}

  execute(): Observable<SalesExportResponse> {
    return this.repository.exportSales();
  }
}