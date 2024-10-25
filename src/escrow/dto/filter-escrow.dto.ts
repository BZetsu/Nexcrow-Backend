import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString, IsNumber, IsMongoId, Min } from 'class-validator';
import { ConvertToInt, isValidBigInt } from 'src/common/decorators/util.decorator';

export class FilterEscrowDto {
  @ApiPropertyOptional({
    description: 'Name of the contact person for the escrow',
    example: 'John Doe',
  })
  @IsString()
  @IsOptional()
  contactName: string;

  @ApiPropertyOptional({
    type: 'string',
    description: 'Escrow deadline as a Unix timestamp (in seconds)',
    example: '1672531199',
  })
  @IsString()
  @IsOptional()
  deadline: number;

  @ApiPropertyOptional({
    type: 'string',
    description: 'Amount for the escrow (in BigInt format, represented as a string)',
    example: '1000000000000', // Representing a large number as a string
  })
  @IsString() // Validate as string, then convert to BigInt later
  @isValidBigInt()
  @IsOptional()
  amount: string;

  @ApiPropertyOptional({
    description: 'Telegram link for communication',
    example: 'https://t.me/example',
  })
  @IsString()
  @IsOptional()
  telegramLink: string;

  @ApiPropertyOptional({
    description: 'Materials submitted for the escrow',
    example: 'Materials for the project...',
  })
  @IsString()
  @IsOptional()
  materials: string;

  @ApiPropertyOptional({
    description: 'Detailed description of the escrow',
    example: 'This is a project for developing a website...',
  })
  @IsString()
  @IsOptional()
  description: string;

  @ApiPropertyOptional({
    description: 'Public key of the escrow wallet (as base58)',
    example: '9xqHHH5NbBvgg1SPXEa5o3xPcmxAdk8FS5xUPzSjxrQ2',
  })
  @IsString()
  @IsOptional()
  escrowAddress: string;

  @ApiPropertyOptional({
    description: 'Public key of the freelancer (as base58)',
    example: '9xqHHH5NbBvgg1SPXEa5o3xPcmxAdk8FS5xUPzSjxrQ3',
  })
  @IsString()
  @IsOptional()
  freelancerAddress: string;

  @ApiPropertyOptional({
    description: 'Indicates whether the escrow is private',
    example: false,
  })
  @IsString()
  @IsOptional()
  private: boolean;

  @ApiPropertyOptional({
    description: 'Submission',
    example: '9xqHHH5Nb',
  })
  @IsString()
  @IsOptional()
  submission: string;
}

export class FilterEscrowWithPaginationDto extends PartialType(FilterEscrowDto) {
  @ApiProperty({
    description: 'Escrow unique identifier.',
    type: String,
    format: 'ObjectId',
    example: '60d0fe4f5311236168a109ca', // example ObjectId
    required: false,
  })
  @IsOptional()
  @IsMongoId()
  _id: string;

  @ApiProperty({
    description: 'Number of objects you want returned per page',
    type: Number,
    required: false,
    default: 10,
  })
  @ConvertToInt() // Because by default any value passed through query is a string, we need to convert it back to a number.
  @Min(1)
  pagination_size: number = 10;

  @ApiProperty({
    description: 'Page you want to be at. Its self explanatory',
    type: Number,
    required: false,
    default: 1,
  })
  @ConvertToInt()
  @Min(1)
  pagination_page: number = 1;
}
