import {
  IsString,
  IsEmail,
  IsEnum,
  IsOptional,
  IsMongoId,
  IsNotEmpty,
  MinLength,
  Matches,
} from 'class-validator';

export class AddUserDto {

  @IsString()
  @IsNotEmpty({ message: 'Name is required' })
  name: string;

  @IsEmail({}, { message: 'Invalid email format' })
  @IsNotEmpty({ message: 'Email is required' })
  email: string;

  @IsString()
  @MinLength(8, {
    message: 'Password must be at least 8 characters long',
  })
  @Matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
    {
      message:
        'Password must include uppercase, lowercase, number and special character',
    },
  )
  password: string;

  @IsMongoId({ message: 'Invalid role ID format' })
  roleId: string;

  @IsEnum(['active', 'inactive', 'banned'], {
    message: 'Invalid user status',
  })
  userStatus: 'active' | 'inactive' | 'banned';
}

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsEnum(['active', 'inactive', 'banned'])
  userStatus?: string;

  @IsMongoId()
  role: string;

  @IsOptional()
  @IsEmail()
  email?: string;
}
