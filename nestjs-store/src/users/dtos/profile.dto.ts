import { PartialType } from "@nestjs/swagger";
import { IsNotEmpty, IsOptional, IsString, IsUrl } from "class-validator";

export class createProfileDto {
  @IsString()
  @IsNotEmpty()
  readonly name: string;

  @IsString()
  @IsNotEmpty()
  readonly lastName: string;

  @IsString()
  @IsOptional()
  @IsUrl()
  readonly avatar: string;
}

export class UpdateProfileDto extends PartialType(createProfileDto) {}