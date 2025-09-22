import { Injectable } from "@angular/core";
import { OperatorRepository } from "../../domain/repositories/operators.repository";
import { Observable } from "rxjs";
import { DataOperator, Operator, OperatorsList } from "../../domain/models/operators-model";

@Injectable({ providedIn: 'root' })
export class OperatorsFindAllUseCase {
  constructor(private repository: OperatorRepository) {}

  execute(): Observable<OperatorsList> {
    return this.repository.getAll();
  }
}

@Injectable({ providedIn: 'root' })
export class OperatorCreateUseCase {
  constructor(private repository: OperatorRepository) {}

  execute(data: Operator): Observable<DataOperator> {
    return this.repository.create(data);
  }
}

@Injectable({ providedIn: 'root' })
export class OperatorUpdateUseCase {
  constructor(private repository: OperatorRepository) {}

  execute(id: string | number, data: Operator): Observable<DataOperator> {
    return this.repository.update(id, data);
  }
}