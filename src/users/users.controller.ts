import { Controller, Get, Post, Body, Param, Delete, Put } from '@nestjs/common';
import { UsersService } from './users.service.js'
import { User} from './user.entity.js'

@Controller('users')
export class UsersController {
    constructor(private readonly userService: UsersService){}
}
