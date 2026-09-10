import { IsString, IsNotEmpty, IsEmail, Length, IsOptional, ValidateNested } from 'class-validator';
// import { PartialType } from '@nestjs/mapped-types';
import { PartialType, ApiProperty, OmitType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { createProfileDto, UpdateProfileDto } from './profile.dto';

export class CreateUserDto {
  @IsString()
  name: string;

  @IsString()
  @IsEmail()
  @ApiProperty({
    description: 'The email of the user',
    example: 'example@gmail.com',
  })
  readonly email: string;

  @IsString()
  @IsNotEmpty()
  @Length(6)
  readonly password: string;

  @IsNotEmpty()
  readonly role: string;

  @ValidateNested()
  @Type(() => createProfileDto)
  @IsNotEmpty()
  profile: createProfileDto;
}


export class UpdateUserDto extends PartialType(OmitType(CreateUserDto, ['profile'])) {
  @ValidateNested()
  @Type(() => UpdateProfileDto)
  @IsOptional()
  profile: UpdateProfileDto;
}
