import { IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator";

export class ChangePasswordDto {
    @IsNotEmpty({message: 'LE MOT DE PASSE EST REQUIS.'})
    @IsEmail({}, {message: 'L\'EMAIL EST REQUIS.'})
    email: string;

    @IsNotEmpty({message: 'LE MOT DE PASSE EST REQUIS.'})
    @IsString()
    @MinLength(6, {
        message: 'VOTRE ANCIEN MOT DE PASSE DOIT FAIRE PLUS DE 6 CARACTERES.'
    })
    oldPassword: string;

    @IsNotEmpty({message: 'LE MOT DE PASSE EST REQUIS.'})
    @IsString()
    @MinLength(6, {
        message: 'VOTRE NOUVEAU MOT DE PASSE DOIT FAIRE PLUS DE 6 CARACTERES.'
    })
    newPassword: string;
}