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

  @ApiPropertyOptional({
    description: 'Indicates whether the escrow has been checked',
    example: true,
  })
  @IsBoolean()
  @IsOptional()
  checked: boolean;

  @ApiPropertyOptional({
    description: 'Signature for the escrow',
    example: '3045022100c1e...',
  })
  @IsString()
  @IsOptional()
  signature: string;
}

export class FilterEscrowWithPaginationDto extends PartialType(FilterEscrowDto) {
  @ApiPropertyOptional({ description: 'Number of objects per page', type: Number, default: 10 })
  @ConvertToInt()
  @Min(1)
  pagination_size: number = 10;

  @ApiPropertyOptional({ description: 'Page number', type: Number, default: 1 })
  @ConvertToInt()
  @Min(1)
  pagination_page: number = 1;
}
