import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
} from '@nestjs/common';
import { UsersService } from './users.service.js';
import { CloudinaryService } from '../cloudinary/cloudinary.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';

@Controller('user')
export class UsersController {
  constructor(
    private readonly cloudinaryService: CloudinaryService,
    private readonly userService: UsersService,
  ) {}

  // // GET ALL USER
  // @Get()
  // async findAll(): Promise<User[]> {
  //   return await this.userService.findAll();
  // }
  // // GET ONE USER
  // @Get(':id')
  // async findOne(@Param('id') id: number): Promise<User> {
  //   const user = await this.userService.findOne(id);

  //   if (!user) {
  //     throw new Error(`User with ID ${id} not found...`);
  //   }
  //   return user;
  // }

  // // CREATE USER
  // @Post()
  // async create(@Body('user') user: User): Promise<User> {
  //   return await this.userService.create(user);
  // }

  // // UPDATE USER
  // @Put('id')
  // async update(@Param('id') id: number, @Body() user: User): Promise<User> {
  //   return await this.userService.update(id, user);
  // }

  // // DELETE USER
  // @Delete('id')
  // async delete(@Param('id') id: number): Promise<void> {
  //   return await this.userService.delete(id);
  // }

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.createUser(createUserDto);
  }
}
