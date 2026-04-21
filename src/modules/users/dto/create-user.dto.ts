import { IsEmail, IsString, MinLength, IsOptional, IsStrongPassword } from 'class-validator';

export class CreateUserDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsEmail({}, { message: 'Email is invalid' })
  email: string;

  @MinLength(6, { message: 'Password too short' })
  password: string;
}