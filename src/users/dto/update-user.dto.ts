import { PartialType } from "@nestjs/mapped-types";
import { IsNotEmpty, IsString } from "class-validator";
import { CreateUserDto } from "./CreateUserDto.dto.js";


export class UpdateUserDto extends PartialType(CreateUserDto) {
    @IsNotEmpty()
    @IsString({message: 'VOUS DEVEZ FOURNIR UN PRENOM'})
    lastName: string;

    @IsNotEmpty()
    @IsString({message: 'VOUS DEVEZ FOURNIR UN PRENOM'})
    firstName: string;

    @IsNotEmpty()
    @IsString({message: 'VOUS DEVEZ FOURNIR UNE ADRESSE'})
    address1: string;

    @IsString()
    address2: string | null;

    @IsNotEmpty()
    @IsString({message: 'VOUS DEVEZ FOURNIR UN TELEPHONE'})
    tel1: string;

    @IsString()
    tel2: string | null;
}