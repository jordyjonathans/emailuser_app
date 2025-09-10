import { User } from "@data/models/user";
import { UserRepository } from "@data/repositories/userRepository";
import { inject, injectable } from "tsyringe";

@injectable()
export class UserUseCase {
  constructor(@inject(UserRepository) private repository: UserRepository) {}

  getUsers = (): Promise<User[]> => this.repository.getUsers();
}
