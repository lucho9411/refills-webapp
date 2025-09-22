import { Injectable } from '@angular/core';
import { ErrorService } from '../../../../shared/services/error.service';
import { HttpClient } from '@angular/common/http';
import { ProfilesRepository } from '../../domain/repositories/profiles.repository';
import { environment } from '../../../../../environments/environment';
import { UserInfoResponse } from '../../domain/models/user.model';
import { catchError, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProfilesService extends ProfilesRepository{

  constructor(
    private http: HttpClient,
    private readonly errorService: ErrorService,
  ) {
    super();
  }

  findAllSeller(): Observable<UserInfoResponse> {
    return this.http.get<UserInfoResponse>(`${environment.apiUrl}/profiles/list`).pipe(
      catchError(err => this.errorService.handleError<UserInfoResponse>(err))
    );
  }
}
