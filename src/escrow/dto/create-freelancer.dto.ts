import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { isValidBigInt } from 'src/common/decorators/util.decorator';

export class CreateFreelancerDto {
  @ApiProperty({
    description: 'Name of the contact person for the escrow',
    example: 'John Doe',
  })
  @IsString()
  @IsNotEmpty()
  contactName: string;

  @ApiProperty({
    description: 'Escrow deadline as a Unix timestamp (in seconds)',
    example: 1672531199,
  })
  @IsNumber()
  @IsNotEmpty()
  createdAtUTC: number;

  @ApiProperty({
    type: 'string',
    description: 'Amount for the escrow (in BigInt format, represented as a string)',
    example: '1000000000000', // Representing a large number as a string
  })
  @IsString()
  @isValidBigInt()
  @IsNotEmpty()
  amount: string;

  // @ApiProperty({
  //   description: 'Telegram link for communication',
  //   example: 'https://t.me/example',
  // })
  // @IsString()
  // @IsNotEmpty()
  // telegramLink: string;

  // @ApiPropertyOptional({
  //   description: 'Materials submitted for the escrow',
  //   example: 'Materials for the project...',
  // })
  // @IsString()
  // @IsOptional()
  // materials?: string;

  @ApiProperty({
    description: 'Detailed description of the escrow',
    example: 'This is a project for developing a website...',
  })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({
    description: 'Public key of the escrow wallet (as base58)',
    example: '9xqHHH5NbBvgg1SPXEa5o3xPcmxAdk8FS5xUPzSjxrQ2',
  })
  @IsString()
  @IsNotEmpty()
  escrowAddress: string;

  @ApiPropertyOptional({
    description: 'Public key of the freelancer (as base58)',
    example: '9xqHHH5NbBvgg1SPXEa5o3xPcmxAdk8FS5xUPzSjxrQ3',
  })
  @IsString()
  @IsOptional()
  freelancerAddress?: string;

  @ApiProperty({
    description: 'Unique application address',
    example: '9xqHHH5NbBvgg1SPXEa5o3xPcmxAdk8FS5xUPzSjxrQ3',
  })
  @IsString()
  @IsNotEmpty()
  applicationAddress: string;

  //   @ApiPropertyOptional({
  //     description: 'Indicates whether the escrow is private',
  //     example: false,
  //   })
  //   @IsBoolean()
  //   @IsOptional()
  //   private?: boolean;

  @ApiPropertyOptional({
    description: 'Freelancer application status',
    example: 'ongoing',
  })
  @IsString()
  @IsOptional()
  status: string;

  @ApiPropertyOptional({
    description: 'Escrow deadline as a Unix timestamp (in seconds)',
    example: 1672531199,
  })
  @IsNumber()
  @IsOptional()
  deadline: number;

  @ApiPropertyOptional({
    description: 'Freelancer application time zone',
    example: 'GMT + 1',
  })
  @IsString()
  @IsOptional()
  timeZone: string;

  @ApiPropertyOptional({
    description: 'Auto-approve this application (for direct contract invitations)',
    example: false,
  })
  @IsOptional()
  autoApproved?: boolean;

  @ApiPropertyOptional({
    description: 'Telegram username (without @)',
    example: 'johndoe',
  })
  @IsString()
  @IsOptional()
  telegramUsername?: string;
}
