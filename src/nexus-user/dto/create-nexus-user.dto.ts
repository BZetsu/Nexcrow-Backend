import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsValidEmail, ToLowerCase } from 'src/common/decorators/util.decorator';
import {
  IsString,
  IsArray,
  IsOptional,
  IsNotEmpty,
  IsUrl,
  IsNumberString,
  IsEmail,
} from 'class-validator';

export class CreateNexusUserDto {
  @ApiProperty({
    description: 'Full name of the user',
    example: 'John Doe',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'Profile image URL of the user',
    example: 'https://example.com/profile-image.jpg',
  })
  @IsString()
  @IsUrl()
  @IsNotEmpty()
  image: string;

  // @ApiProperty({
  //   description: 'Category the user belongs to',
  //   example: 'Developer',
  // })
  // @IsString()
  // @IsNotEmpty()
  // category: string;

  // @ApiProperty({
  //   description: 'Roles assigned to the user',
  //   example: ['Admin', 'User'],
  //   type: [String],
  // })
  // @IsArray()
  // @IsString({ each: true })
  // @IsNotEmpty()
  // roles: string[];

  // @ApiProperty({
  //   description: 'Level of expertise of the user',
  //   example: 'Senior',
  // })
  // @IsString()
  // @IsNotEmpty()
  // levelOfExpertise: string;

  // @ApiProperty({
  //   description: 'Payment rate per hour, stored as a string due to large number handling',
  //   example: '5000000000000000000', // Represents a large number (BigInt)
  // })
  // @IsNumberString()
  // @IsNotEmpty()
  // paymentRatePerHour: string;

  // @ApiProperty({
  //   description: 'Profile overview or bio of the user',
  //   example: 'Experienced full-stack developer with a focus on backend development.',
  // })
  // @IsString()
  // @IsNotEmpty()
  // profileOverview: string;

  @ApiPropertyOptional({
    description: 'Additional information about the user',
    example: 'Available for contract work',
  })
  @IsString()
  @IsOptional()
  others: string;

  // @ApiProperty({
  //   description: 'Negotiation details for the user',
  //   example: 'Open to negotiate on project-based tasks',
  // })
  // @IsString()
  // @IsNotEmpty()
  // negotiation: string;

  // @ApiPropertyOptional({
  //   description: 'User portfolio link',
  //   example: 'https://example.com/portfolio',
  // })
  // @IsString()
  // @IsUrl()
  // @IsOptional()
  // portfolio?: string;

  // @ApiPropertyOptional({
  //   description: 'User resume link',
  //   example: 'https://example.com/resume.pdf',
  // })
  // @IsString()
  // @IsUrl()
  // @IsOptional()
  // resume?: string;

  // @ApiPropertyOptional({
  //   description: 'Terms of service page link',
  //   example: 'https://example.com/tosp',
  // })
  // @IsString()
  // @IsUrl()
  // @IsOptional()
  // tosp?: string;

  // @ApiProperty({
  //   description: 'Timezone of the user',
  //   example: 'GMT+1',
  // })
  // @IsString()
  // @IsNotEmpty()
  // timeZone: string;

  // @ApiProperty({
  //   description: 'Country of the user',
  //   example: 'USA',
  // })
  // @IsString()
  // @IsNotEmpty()
  // country: string;

  @ApiPropertyOptional({
    description: 'Twitter handle of the user',
    example: '@john_doe',
  })
  @IsString()
  @ToLowerCase()
  @IsOptional()
  twitter?: string;

  @ApiProperty({
    description: 'Wallet address of the user, derived from anchorWallet.publicKey.toBase58()',
    example: '9b1qk3ld...93akjsf',
  })
  @IsString()
  @IsNotEmpty()
  address: string;

  @ApiProperty({
    description: 'User ID, derived from user.toBase58()',
    example: '8dsf13lj2...kdf918a',
  })
  @IsString()
  @IsNotEmpty()
  userId: string;

  @ApiPropertyOptional({
    description: 'Email of the user',
    example: 'orjim@gmail.com',
  })
  @IsOptional()
  @IsString()
  @IsEmail()
  // @IsValidEmail()
  @ToLowerCase()
  email?: string;

  // @ApiPropertyOptional({
  //   description: 'LinkedIn profile URL',
  //   example: 'https://linkedin.com/in/johndoe',
  // })
  // @IsString()
  // @IsUrl()
  // @IsOptional()
  // linkedin?: string;

  // @ApiPropertyOptional({
  //   description: 'Discord ID of the user',
  //   example: 'JohnDoe#1234',
  // })
  // @IsString()
  // @IsOptional()
  // discordId?: string;

  // @ApiPropertyOptional({
  //   description: 'Telegram ID of the user',
  //   example: '@john_doe',
  // })
  // @IsString()
  // @IsOptional()
  // telegramId?: string;

  // @ApiPropertyOptional({
  //   description: 'Website of the user',
  //   example: 'https://johndoe.com',
  // })
  // @IsString()
  // @IsUrl()
  // @IsOptional()
  // website?: string;
}
