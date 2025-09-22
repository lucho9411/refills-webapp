import { Observable } from 'rxjs';
import { DataOperator, Operator, OperatorsList } from '../models/operators-model';

export abstract class OperatorRepository {
  abstract getAll(): Observable<OperatorsList>;
  abstract getByName(id: string | number): Observable<DataOperator>;
  abstract create(data: Operator): Observable<DataOperator>;
  abstract update(id: string | number, data: Operator): Observable<DataOperator>;
  abstract setImage(code: string | undefined,formData: FormData): Observable<Operator>;
  abstract exportCsv(): Observable<any>;
}