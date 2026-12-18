import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class ResetPasswordDto {
  @IsNotEmpty({ message: 'LE NOM EST REQUIS.' })
  @IsEmail({}, { message: 'VOUS DEVEZ FOURNIR UN EMAIL' })
  email: string;

  @IsNotEmpty({ message: 'LE NOUVEAU MOT DE PASSE EST REQUIS.' })
  @IsString({})
  @MinLength(6, {
    message: 'VOTRE NOUVEAU MOT DE PASSE DOIT FAIRE PLUS DE 6 CARACTERES',
  })
  newPassword: string;

  @IsNotEmpty({ message: 'LE CONFIRM MOT DE PASSE EST REQUIS.' })
  @IsString({})
  @MinLength(6, {
    message: 'VOTRE CONFIRM MOT DE PASSE DOIT FAIRE PLUS DE 6 CARACTERES',
  })
  confirmPassword: string;
}
