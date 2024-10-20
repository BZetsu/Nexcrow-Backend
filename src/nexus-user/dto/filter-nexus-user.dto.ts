import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsArray, IsOptional, IsNotEmpty, IsUrl, IsNumberString } from 'class-validator';

export class FilterNexusUserDto {
  @ApiPropertyOptional({
    description: 'Full name of the user',
    example: 'John Doe',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiPropertyOptional({
    description: 'Profile image URL of the user',
    example: 'https://example.com/profile-image.jpg',
  })
  @IsString()
  @IsUrl()
  @IsNotEmpty()
  image: string;

  @ApiPropertyOptional({
    description: 'Category the user belongs to',
    example: 'Developer',
  })
  @IsString()
  @IsNotEmpty()
  category: string;

  @ApiPropertyOptional({
    description: 'Roles assigned to the user',
    // example: ['Admin', 'User'],
    // type: [String],
  })
  // @IsArray()
  // @IsString({ each: true })
  @IsString()
  @IsNotEmpty()
  roles: string; //[]

  @ApiPropertyOptional({
    description: 'Level of expertise of the user',
    example: 'Senior',
  })
  @IsString()
  @IsNotEmpty()
  levelOfExpertise: string;

  @ApiPropertyOptional({
    description: 'Payment rate per hour, stored as a string due to large number handling',
    example: '5000000000000000000', // Represents a large number (BigInt)
  })
  @IsNumberString()
  @ApiPropertyOptional({
    description: 'Website of the user',
    example: 'https://johndoe.com',
  })
  @IsString()
  @IsUrl()
  @IsOptional()
  website: string;

  @ApiPropertyOptional({
    description: 'timezone of the user',
    example: 'GMT',
  })
  @IsString()
  @IsOptional()
  timeZone: string;
}
