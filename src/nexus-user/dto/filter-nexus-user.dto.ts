import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsArray,
  IsOptional,
  IsNotEmpty,
  IsUrl,
  IsNumberString,
  IsEmail,
  Min,
} from 'class-validator';
import { ConvertToInt, ToLowerCase } from 'src/common/decorators/util.decorator';

export class FilterNexusUserDto {
  @ApiPropertyOptional({
    description: 'Full name of the user',
    example: 'John Doe',
  })
  @IsString()
  @IsOptional()
  name: string;

  @ApiPropertyOptional({
    description: 'Profile image URL of the user',
    example: 'https://example.com/profile-image.jpg',
  })
  @IsString()
  @IsUrl()
  @IsOptional()
  image: string;

  @ApiPropertyOptional({
    description: 'Category the user belongs to',
    example: 'Developer',
  })
  @IsString()
  @IsOptional()
  category: string;

  @ApiPropertyOptional({
    description: 'Roles assigned to the user',
    // example: ['Admin', 'User'],
    // type: [String],
  })
  // @IsArray()
  // @IsString({ each: true })
  @IsString()
  @IsOptional()
  roles: string; //[]

  @ApiPropertyOptional({
    description: 'Level of expertise of the user',
    example: 'Senior',
  })
  @IsString()
  @IsOptional()
  levelOfExpertise: string;

  @ApiPropertyOptional({
    description: 'Payment rate per hour, stored as a string due to large number handling',
    example: '5000000000000000000', // Represents a large number (BigInt)
  })
  @IsNumberString()
  @IsOptional()
  paymentRatePerHour: string;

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

  @ApiPropertyOptional({
    description: 'Email of the user',
    example: 'orjim@gmail.com',
  })
  @IsOptional()
  @IsString()
  @IsEmail()
  @ToLowerCase()
  email?: string;

  @ApiPropertyOptional({
    description: 'Twitter handle of the user',
    example: '@john_doe',
  })
  @IsString()
  @ToLowerCase()
  @IsOptional()
  twitter: string;

  @ApiPropertyOptional({
    description: 'Indicates if the user is checked',
    example: 'true',
  })
  @IsString()
  @IsOptional()
  checked: string;

  @ApiPropertyOptional({
    description: 'Signature of the user',
    example: 'John Doe',
  })
  @IsString()
  @IsOptional()
  signature: string;
}

export class FilterNexusUserWithPaginationDto extends FilterNexusUserDto {
  @ApiPropertyOptional({ description: 'Number of objects per page', type: Number, default: 10 })
  @ConvertToInt()
  @Min(1)
  pagination_size: number = 10;

  @ApiPropertyOptional({ description: 'Page number', type: Number, default: 1 })
  @ConvertToInt()
  @Min(1)
  pagination_page: number = 1;
}
