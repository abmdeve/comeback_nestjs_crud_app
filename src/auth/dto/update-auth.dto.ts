import { PartialType } from '@nestjs/mapped-types';
import { CreateAuthDto } from './create-auth.dto.js';

export class UpdateAutoDto extends PartialType(CreateAuthDto) {}
