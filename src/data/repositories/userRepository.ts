import { ApiClient } from "@core/network/apiClient";
import { User } from "@data/models/user";
import { inject, injectable } from "tsyringe";

@injectable()
export class UserRepository {
  constructor(@inject(ApiClient) private apiClient: ApiClient) {}

  getUsers = (): Promise<User[]> =>
    this.apiClient.fetchData<User[]>({
      uri: "/users",
    });
}
