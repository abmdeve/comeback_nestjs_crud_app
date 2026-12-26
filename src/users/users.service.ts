import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity.js';
import { CreateAuthDto } from '../auth/dto/create-auth.dto.js';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        // private usersRepository: Repository<User>,
        private usersRepo: Repository<User>,
    ){}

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
async createUser(createUserDto: CreateAuthDto){
return await this.usersRepo.save(createUserDto)
}

}
