import { UserRole } from '../../enum/user_role.enum.js';
import { User } from '../entities/user.entity.js';

class UserSerialized {
  idUser: number;
  lastName: string;
  firstName: string;
  email: string;
  address1: string;
  address2: string | null;
  tel1: string;
  tel2: string | null;
  role: UserRole;
}

export class UserSerializer {
  static serialize(users: User): UserSerialized {
    const user = new UserSerialized();

    user.idUser = users.idUser;
    user.address1 = users.address1;
    user.address2 = users.address2;
    user.email = users.email;
    user.firstName = users.firstName;
    user.lastName = users.lastName;
    user.tel1 = users.tel1;
    user.tel2 = users.tel2;
    user.role = users.role;

    return user;
  }
}
