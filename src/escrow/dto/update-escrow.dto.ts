import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsOptional, IsString, IsNumber } from 'class-validator';
import { isValidBigInt } from 'src/common/decorators/util.decorator';
import { EscrowStatus } from '../escrow.interface';

export class UpdateEscrowDto {
  // @ApiProperty({
  //   description: 'Name of the contact person for the escrow',
  //   example: 'John Doe',
  // })
  // @IsString()
  // @IsNotEmpty()
  // contactName: string;

  @ApiPropertyOptional({
    description: 'Escrow deadline as a Unix timestamp (in seconds)',
    example: 1672531199,
  })
  @IsNumber()
  @IsNotEmpty()
  deadline: number;

  // @ApiProperty({
  //   description: 'Amount for the escrow (in BigInt format, represented as a string)',
  //   example: '1000000000000', // Representing a large number as a string
  // })
  // @IsString() // Validate as string, then convert to BigInt later
  // @isValidBigInt()
  // @IsNotEmpty()
  // amount: string;

  @ApiPropertyOptional({
    description: 'Telegram link for communication',
    example: 'https://t.me/example',
  })
  @IsString()
  @IsNotEmpty()
  telegramLink: string;

  // @ApiPropertyOptional({
  //   description: 'Materials submitted for the escrow',
  //   example: 'Materials for the project...',
  // })
  // @IsString()
  // @IsOptional()
  // materials?: string;

  @ApiPropertyOptional({
    description: 'Detailed description of the escrow',
    example: 'This is a project for developing a website...',
  })
  @IsString()
  @IsOptional()
  description: string;

  // @ApiProperty({
  //   description: 'Public key of the escrow wallet (as base58)',
  //   example: '9xqHHH5NbBvgg1SPXEa5o3xPcmxAdk8FS5xUPzSjxrQ2',
  // })
  // @IsString()
  // @IsNotEmpty()
  // escrowAddress: string;

  // @ApiPropertyOptional({
  //   description: 'Public key of the freelancer (as base58)',
  //   example: '9xqHHH5NbBvgg1SPXEa5o3xPcmxAdk8FS5xUPzSjxrQ3',
  // })
  // @IsString()
  // @IsOptional()
  // freelancerAddress?: string;

  @ApiPropertyOptional({
    description: 'Indicates whether the escrow is private',
    example: false,
  })
  @IsBoolean()
  @IsOptional()
  private?: boolean;

  @ApiPropertyOptional({
    description: 'Submission',
    example: '9xqHHH5Nb',
  })
  @IsString()
  @IsOptional()
  submission: string;
}

export class InitEscrowDto {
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
  deadline: number;

  @ApiProperty({
    description: 'Amount for the escrow (in BigInt format, represented as a string)',
    example: '1000000000000', // Representing a large number as a string
  })
  @IsString() // Validate as string, then convert to BigInt later
  @isValidBigInt()
  @IsNotEmpty()
  amount: string;

  @ApiProperty({
    description: 'Telegram link for communication',
    example: 'https://t.me/example',
  })
  @IsString()
  @IsNotEmpty()
  telegramLink: string;

  @ApiPropertyOptional({
    description: '(Update) Materials submitted for the escrow',
    example: 'Materials for the project...',
  })
  @IsString()
  @IsOptional()
  materials?: string;

  @ApiPropertyOptional({
    description: '(Update) Detailed description of the escrow',
    example: 'This is a project for developing a website...',
  })
  @IsString()
  @IsNotEmpty()
  description?: string;

  @ApiPropertyOptional({
    description: '(Update) Public key of the escrow wallet (as base58)',
    example: '9xqHHH5NbBvgg1SPXEa5o3xPcmxAdk8FS5xUPzSjxrQ2',
  })
  @IsString()
  @IsNotEmpty()
  escrowAddress?: string;

  // @ApiPropertyOptional({
  //   description: '(Update) Public key of the freelancer (as base58)',
  //   example: '9xqHHH5NbBvgg1SPXEa5o3xPcmxAdk8FS5xUPzSjxrQ3',
  // })
  // @IsString()
  // @IsOptional()
  // freelancerAddress?: string;

  @ApiPropertyOptional({
    description: '(Update) Intended recipient for direct contracts',
    example: 'Zejaymes',
  })
  @IsString()
  @IsOptional()
  recipientAddress?: string;

  // @ApiPropertyOptional({
  //   description: '(Update) Indicates whether the escrow is private',
  //   example: false,
  // })
  // @IsBoolean()
  // @IsOptional()
  // private?: boolean;

  @ApiPropertyOptional({
    description: 'Submission',
    example: '9xqHHH5Nb',
  })
  @IsString()
  @IsOptional()
  submission: string;

  @ApiPropertyOptional({
    description: 'Status of the escrow contract',
    example: EscrowStatus.Pending,
    enum: EscrowStatus,
  })
  @IsString()
  @IsOptional()
  status: string;
}

export class SubmitEscrowMaterialsDto {
  // @ApiProperty({
  //   description: 'Name of the contact person for the escrow',
  //   example: 'John Doe',
  // })
  // @IsString()
  // @IsNotEmpty()
  // contactName: string;

  // @ApiProperty({
  //   description: 'Escrow deadline as a Unix timestamp (in seconds)',
  //   example: 1672531199,
  // })
  // @IsNumber()
  // @IsNotEmpty()
  // deadline: number;

  // @ApiProperty({
  //   description: 'Amount for the escrow (in BigInt format, represented as a string)',
  //   example: '1000000000000', // Representing a large number as a string
  // })
  // @IsString() // Validate as string, then convert to BigInt later
  // @isValidBigInt()
  // @IsNotEmpty()
  // amount: string;

  // @ApiProperty({
  //   description: 'Telegram link for communication',
  //   example: 'https://t.me/example',
  // })
  // @IsString()
  // @IsNotEmpty()
  // telegramLink: string;

  @ApiPropertyOptional({
    description: 'Materials submitted for the escrow',
    example: 'Materials for the project...',
  })
  @IsString()
  @IsOptional()
  materials: string;

  // @ApiPropertyOptional({
  //   description: '(Update) Detailed description of the escrow',
  //   example: 'This is a project for developing a website...',
  // })
  // @IsString()
  // @IsNotEmpty()
  // description?: string;

  // @ApiPropertyOptional({
  //   description: '(Update) Public key of the escrow wallet (as base58)',
  //   example: '9xqHHH5NbBvgg1SPXEa5o3xPcmxAdk8FS5xUPzSjxrQ2',
  // })
  // @IsString()
  // @IsNotEmpty()
  // escrowAddress?: string;

  // @ApiPropertyOptional({
  //   description: '(Update) Public key of the freelancer (as base58)',
  //   example: '9xqHHH5NbBvgg1SPXEa5o3xPcmxAdk8FS5xUPzSjxrQ3',
  // })
  // @IsString()
  // @IsOptional()
  // freelancerAddress?: string;

  // @ApiPropertyOptional({
  //   description: '(Update) Indicates whether the escrow is private',
  //   example: false,
  // })
  // @IsBoolean()
  // @IsOptional()
  // private?: boolean;

  @ApiPropertyOptional({
    description: 'Submission',
    example: '9xqHHH5Nb',
  })
  @IsString()
  @IsOptional()
  submission: string;
}
