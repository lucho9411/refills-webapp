import { Injectable } from "@angular/core";
import { ProfilesRepository } from "../../domain/repositories/profiles.repository";
import { Observable } from "rxjs";
import { UserInfoResponse } from "../../domain/models/user.model";

@Injectable({ providedIn: 'root' })
export class FindAllSellerUseCase {
  constructor(private repository: ProfilesRepository) {}

  execute(): Observable<UserInfoResponse> {
    return this.repository.findAllSeller();
  }
}