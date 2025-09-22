import { Observable } from "rxjs";
import { UserInfoResponse } from "../models/user.model";

export abstract class ProfilesRepository {
    abstract findAllSeller(): Observable<UserInfoResponse>;
}