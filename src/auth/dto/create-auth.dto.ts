import { IsBoolean, IsEmail, IsEnum, IsNotEmpty, IsString, MinLength } from "class-validator";
import { UserRole } from "../../enum/user_role.enum.js";


export class CreateAuthDto {
    @IsNotEmpty({message: 'LE NOM EST REQUIS.'})
    @IsString({message: 'VOUS DEVEZ FOURNIR UN PRENOM'})
    lastName: string;

    @IsNotEmpty({message: 'LE NOM EST REQUIS.'})
    @IsString({message: 'VOUS DEVEZ FOURNIR UN NOM'})
    firstName: string;

    @IsNotEmpty({message: 'LE NOM EST REQUIS.'})
    @IsEmail({},{message: 'VOUS DEVEZ FOURNIR UN EMAIL'})
    email: string;

    @IsEnum(UserRole)
    role: UserRole

    @IsNotEmpty({message: ''})
    @IsBoolean({})
    isVerified: boolean;

    @IsNotEmpty({message: 'LE NOM EST REQUIS.'})
    @IsString({message: 'VOUS DEVEZ FOURNIR UNE ADRESSE'})
    address1: string;

    @IsString({message: 'VOUS DEVEZ FOURNIR UNE DEUXIEME ADRESSE FACULTATIF.'})
    address2: string | null;

        @IsNotEmpty({message: 'LE TELEPHONE EST REQUIS.'})
    @IsString()
    tel1: string
    
        @IsNotEmpty({message: 'LE TELEPHONE EST REQUIS.'})
    @IsString()
    tel2: string | null
}