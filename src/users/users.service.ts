import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateAuthDto } from '../auth/dto/create-auth.dto.js';
import { User } from './entities/user.entity.js';
import { UpdateUserDto } from './dto/update-user.dto.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    // private usersRepository: Repository<User>,
    private usersRepo: Repository<User>,
  ) {}

  //   // GET ALL USERS
  //     async findAll(): Promise<User[]>{
  //         return await this.usersRepository.find();
  //     }
  // // GET ONE USER
  //     async findOne(id: number): Promise<User>{
  // const user = await this.usersRepository.findOne({where: {id}});
  //         if (!user) {
  //             throw new NotFoundException(`User with ID ${id} not found`)
  //         }

  //         return user
  //     }
  //     // CREATE A USER
  //     async create(user: User): Promise<User>{
  //         const newUser = this.usersRepository.create(user);

  //         return await this.usersRepository.save(newUser);
  //     }
  //     // UPDATE A USER
  //     async update(id: number, user: User): Promise<User>{

  //         // return await this.usersRepository.save(updateUser)
  //         const updateUser = await this.usersRepository.update(id, user);
  //         if (updateUser.affected === 0) {
  //             throw new NotFoundException(`User with ID ${id} not found...`)
  //         }

  //         const updatedUser = await this.usersRepository.findOne({where: {id}});

  //         if (!updatedUser) {
  //                            throw new NotFoundException(`User with ID ${id} not found...`)

  //         }

  //         return updatedUser

  //     }

  //     // DELETE A USER
  //     async delete(id: number): Promise<void>{

  //         const user = this.findOne(id)
  //         if (!user) {
  //             throw new NotFoundException (`User With ID ${id} Not Found.`)
  //         }
  //         await this.usersRepository.delete(id)

  //          throw new NotFoundException (`User with ID ${id} is delete.`)
  //     }

  // CREATE USER FUNCTION
  async createUser(createUserDto: CreateAuthDto) {
    return await this.usersRepo.save(createUserDto);
  }

  // CHANGE PASSEWORD FUNCTION
  async changePassword(id: number, user: CreateAuthDto) {
    return await this.usersRepo.update(id, user);
  }

  // RESET PASSEWORD FUNCTION
  async resetPassword(id: number, user: CreateAuthDto) {
    return await this.usersRepo.update(id, user);
  }

  //   GET ONE USER BY ID
  async findOneById(id: number) {
    const user = await this.usersRepo.findOne({ where: { idUser: id } });

    if (!user) {
      throw new NotFoundException(
        `THIS ACTION RETURNS A #${user} USER IS NOT FOUND`,
      );
    }
    return user;
  }

  // GET ONE USER BY EMAIL OR PHONE NUMBER
  async findUserByEmailOrPhone(
    email: string,
    tel1: string,
    tel2: string,
  ): Promise<User | null> {
    return this.usersRepo.findOne({
      where: [{ email: email }, { tel1: tel1 }, { tel2: tel2 }],
    });
  }

  //   UPDATE USER FUNCTION
  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.findOneById(id);

    if (!user) {
      throw new NotFoundException('USER NOT FOUND TO UPDATE THERE...');
    }

    // VERIFIED IF USER ACCOUNT IS ACTIF
    if (!user.isVerified) {
      throw new NotFoundException(
        "VOTRE COMPTE N'EST PAS ENCORE ACTIVE. VOUS NE POUVEZ PAS MODIFIER CE COMPTE...",
      );
    }
    await this.usersRepo.update(id, updateUserDto);
    return await this.findOneById(user.idUser);
  }

  //   REMOVE USER FUNCTION
  async remove(id: number) {
    const user = await this.findOneById(id);
    if (!user) {
      throw new NotFoundException('USER NOT FOUND TO UPDATE THERE...');
    }

    // VERIFIED IF USER ACCOUNT IS ACTIF
    if (!user.isVerified) {
      throw new NotFoundException(
        "VOTRE COMPTE N'EST PAS ENCORE ACTIVE. VOUS NE POUVEZ PAS SUPPRIMER CE COMPTE...",
      );
    }
    await this.usersRepo.delete(id);
    return {
      message: `USER ID ${id} WAS DELETED WITH SUCCESSFULY...`,
    };
  }

  // UPLOADE USER IMAGE
  async updateUserImage(userId: number, imageUrl: string) {
    await this.usersRepo.update(userId, { userImage: imageUrl });

    // await this.usersRepo.findOne({where: {idUser: userId}})
    await this.findOneById(userId);
  }
}
