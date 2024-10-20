import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsOptional, IsString, IsNumber } from 'class-validator';
import { isValidBigInt } from 'src/common/decorators/util.decorator';

export class UpdateFreelancerDto {
  @ApiPropertyOptional({
    description: 'Name of the contact person for the freelancer',
    example: 'John Doe',
  })
  @IsString()
  @IsOptional()
  contactName: string;

  // @ApiPropertyOptional({
  //   description: 'Freelancer deadline as a Unix timestamp (in seconds)',
  //   example: 1672531199,
  // })
  // @IsNumber()
  // @IsNotEmpty()
  // deadline: number;

  @ApiPropertyOptional({
    description: 'Amount for the freelancer (in BigInt format, represented as a string)',
    example: '1000000000000', // Representing a large number as a string
  })
  @IsString() // Validate as string, then convert to BigInt later
  @isValidBigInt()
  @IsOptional()
  amount: string;

  // @ApiPropertyOptional({
  //   description: 'Telegram link for communication',
  //   example: 'https://t.me/example',
  // })
  // @IsString()
  // @IsNotEmpty()
  // telegramLink: string;

  // @ApiPropertyOptional({
  //   description: 'Materials submitted for the freelancer',
  //   example: 'Materials for the project...',
  // })
  // @IsString()
  // @IsOptional()
  // materials?: string;

  @ApiPropertyOptional({
    description: 'Detailed description of the freelancer',
    example: 'This is a project for developing a website...',
  })
  @IsString()
  @IsOptional()
  description: string;

  // @ApiProperty({
  //   description: 'Public key of the freelancer wallet (as base58)',
  //   example: '9xqHHH5NbBvgg1SPXEa5o3xPcmxAdk8FS5xUPzSjxrQ2',
  // })
  // @IsString()
  // @IsNotEmpty()
  // escrowAddress: string;

  @ApiPropertyOptional({
    description: 'Public key of the freelancer (as base58)',
    example: '9xqHHH5NbBvgg1SPXEa5o3xPcmxAdk8FS5xUPzSjxrQ3',
  })
  @IsString()
  @IsOptional()
  freelancerAddress?: string;

  // @ApiPropertyOptional({
  //   description: 'Indicates whether the freelancer is private',
  //   example: false,
  // })
  // @IsBoolean()
  // @IsOptional()
  // private?: boolean;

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
    example: 'GMT+1',
  })
  @IsString()
  @IsOptional()
  timeZone: string;
}

// export class InitEscrowDto {
//   @ApiProperty({
//     description: 'Name of the contact person for the freelancer',
//     example: 'John Doe',
//   })
//   @IsString()
//   @IsNotEmpty()
//   contactName: string;

//   @ApiProperty({
//     description: 'Freelancer deadline as a Unix timestamp (in seconds)',
//     example: 1672531199,
//   })
//   @IsNumber()
//   @IsNotEmpty()
//   deadline: number;

//   @ApiProperty({
//     description: 'Amount for the freelancer (in BigInt format, represented as a string)',
//     example: '1000000000000', // Representing a large number as a string
//   })
//   @IsString() // Validate as string, then convert to BigInt later
//   @isValidBigInt()
//   @IsNotEmpty()
//   amount: string;

//   @ApiProperty({
//     description: 'Telegram link for communication',
//     example: 'https://t.me/example',
//   })
//   @IsString()
//   @IsNotEmpty()
//   telegramLink: string;

//   @ApiPropertyOptional({
//     description: '(Update) Materials submitted for the freelancer',
//     example: 'Materials for the project...',
//   })
//   @IsString()
//   @IsOptional()
//   materials?: string;

//   @ApiPropertyOptional({
//     description: '(Update) Detailed description of the freelancer',
//     example: 'This is a project for developing a website...',
//   })
//   @IsString()
//   @IsNotEmpty()
//   description?: string;

//   @ApiPropertyOptional({
//     description: '(Update) Public key of the freelancer wallet (as base58)',
//     example: '9xqHHH5NbBvgg1SPXEa5o3xPcmxAdk8FS5xUPzSjxrQ2',
//   })
//   @IsString()
//   @IsNotEmpty()
//   escrowAddress?: string;

//   // @ApiPropertyOptional({
//   //   description: '(Update) Public key of the freelancer (as base58)',
//   //   example: '9xqHHH5NbBvgg1SPXEa5o3xPcmxAdk8FS5xUPzSjxrQ3',
//   // })
//   // @IsString()
//   // @IsOptional()
//   // freelancerAddress?: string;

//   // @ApiPropertyOptional({
//   //   description: '(Update) Indicates whether the freelancer is private',
//   //   example: false,
//   // })
//   // @IsBoolean()
//   // @IsOptional()
//   // private?: boolean;
// }

// export class SubmitEscrowMaterialsDto {
//   // @ApiProperty({
//   //   description: 'Name of the contact person for the freelancer',
//   //   example: 'John Doe',
//   // })
//   // @IsString()
//   // @IsNotEmpty()
//   // contactName: string;

//   // @ApiProperty({
//   //   description: 'Freelancer deadline as a Unix timestamp (in seconds)',
//   //   example: 1672531199,
//   // })
//   // @IsNumber()
//   // @IsNotEmpty()
//   // deadline: number;

//   // @ApiProperty({
//   //   description: 'Amount for the freelancer (in BigInt format, represented as a string)',
//   //   example: '1000000000000', // Representing a large number as a string
//   // })
//   // @IsString() // Validate as string, then convert to BigInt later
//   // @isValidBigInt()
//   // @IsNotEmpty()
//   // amount: string;

//   // @ApiProperty({
//   //   description: 'Telegram link for communication',
//   //   example: 'https://t.me/example',
//   // })
//   // @IsString()
//   // @IsNotEmpty()
//   // telegramLink: string;

//   @ApiProperty({
//     description: 'Materials submitted for the freelancer',
//     example: 'Materials for the project...',
//   })
//   @IsString()
//   // @IsOptional()
//   materials: string;

//   // @ApiPropertyOptional({
//   //   description: '(Update) Detailed description of the freelancer',
//   //   example: 'This is a project for developing a website...',
//   // })
//   // @IsString()
//   // @IsNotEmpty()
//   // description?: string;

//   // @ApiPropertyOptional({
//   //   description: '(Update) Public key of the freelancer wallet (as base58)',
//   //   example: '9xqHHH5NbBvgg1SPXEa5o3xPcmxAdk8FS5xUPzSjxrQ2',
//   // })
//   // @IsString()
//   // @IsNotEmpty()
//   // escrowAddress?: string;

//   // @ApiPropertyOptional({
//   //   description: '(Update) Public key of the freelancer (as base58)',
//   //   example: '9xqHHH5NbBvgg1SPXEa5o3xPcmxAdk8FS5xUPzSjxrQ3',
//   // })
//   // @IsString()
//   // @IsOptional()
//   // freelancerAddress?: string;

//   // @ApiPropertyOptional({
//   //   description: '(Update) Indicates whether the freelancer is private',
//   //   example: false,
//   // })
//   // @IsBoolean()
//   // @IsOptional()
//   // private?: boolean;
// }
