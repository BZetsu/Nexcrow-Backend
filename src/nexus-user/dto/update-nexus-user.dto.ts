import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsArray,
  IsOptional,
  IsUrl,
  IsNumberString,
  IsEmail,
  IsNumber,
  IsNotEmpty,
} from 'class-validator';
import { INexusUser } from '../nexus-user.interface';
import { ToLowerCase } from 'src/common/decorators/util.decorator';

export class UpdateNexusUserDto implements INexusUser {
  checked: boolean = undefined;
  signature: string = undefined;
  points: number = undefined;
  // @ApiPropertyOptional({
  //   description: 'Wallet address of the user, derived from anchorWallet.publicKey.toBase58()',
  //   example: '9b1qk3ld...93akjsf',
  // })
  // @IsString()
  // @IsOptional()
  isTwitterVerified: boolean = undefined;
  address: string = undefined;

  @ApiPropertyOptional({
    description: 'Email of the user',
    example: 'orjim@gmail.com',
  })
  @IsOptional()
  @IsString()
  @IsEmail()
  @ToLowerCase()
  email: string;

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
    example: ['Admin', 'User'],
    type: [String],
  })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  roles: string[];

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
    description: 'Profile overview or bio of the user',
    example: 'Experienced full-stack developer with a focus on backend development.',
  })
  @IsString()
  @IsOptional()
  profileOverview: string;

  @ApiPropertyOptional({
    description: 'Additional information about the user',
    example: 'Available for contract work',
  })
  @IsString()
  @IsOptional()
  others: string;

  @ApiPropertyOptional({
    description: 'Negotiation details for the user',
    example: 'Open to negotiate on project-based tasks',
  })
  @IsString()
  @IsOptional()
  negotiation: string;

  @ApiPropertyOptional({
    description: 'User portfolio link',
    example: 'https://example.com/portfolio',
  })
  @IsString()
  @IsUrl()
  @IsOptional()
  portfolio: string;

  @ApiPropertyOptional({
    description: 'User resume link',
    example: 'https://example.com/resume.pdf',
  })
  @IsString()
  @IsUrl()
  @IsOptional()
  resume: string;

  @ApiPropertyOptional({
    description: 'Terms of service page link',
    example: 'https://example.com/tosp',
  })
  @IsString()
  @IsUrl()
  @IsOptional()
  tosp: string;

  @ApiPropertyOptional({
    description: 'Timezone of the user',
    example: 'GMT+1',
  })
  @IsString()
  @IsOptional()
  timeZone: string;

  @ApiPropertyOptional({
    description: 'Country of the user',
    example: 'USA',
  })
  @IsString()
  @IsOptional()
  country: string;

  @ApiPropertyOptional({
    description: 'Twitter handle of the user',
    example: '@john_doe',
  })
  @IsString()
  @ToLowerCase()
  @IsOptional()
  twitter: string;

  @ApiPropertyOptional({
    description: 'User ID, derived from user.toBase58()',
    example: '8dsf13lj2...kdf918a',
  })
  @IsString()
  @IsOptional()
  userId: string;

  @ApiPropertyOptional({
    description: 'LinkedIn profile URL',
    example: 'https://linkedin.com/in/johndoe',
  })
  @IsString()
  @IsUrl()
  @IsOptional()
  linkedin: string;

  @ApiPropertyOptional({
    description: 'Discord ID of the user',
    example: 'JohnDoe#1234',
  })
  @IsString()
  @IsOptional()
  discordId: string;

  @ApiPropertyOptional({
    description: 'Telegram ID of the user',
    example: '@john_doe',
  })
  @IsString()
  @IsOptional()
  telegramId: string;

  @ApiPropertyOptional({
    description: 'Website of the user',
    example: 'https://johndoe.com',
  })
  @IsString()
  @IsUrl()
  @IsOptional()
  website: string;
}

export class AddPointsDto {
  @ApiProperty({
    description: 'Points to be added to the user',
    example: 100,
  })
  @IsNumber()
  @IsNotEmpty()
  points: number;
}
