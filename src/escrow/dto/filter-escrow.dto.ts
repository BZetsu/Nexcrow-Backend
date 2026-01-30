import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsBooleanString, IsOptional, IsString, Min } from 'class-validator';
import { ConvertToInt, isValidBigInt } from 'src/common/decorators/util.decorator';
import { EscrowStatus } from '../escrow.interface';

export class FilterEscrowDto {
  @ApiPropertyOptional({
    description: 'Name of the contact person for the escrow',
  })
  @IsString()
  @IsOptional()
  contactName: string;

  @ApiPropertyOptional({
    type: 'string',
    description: 'Escrow deadline as a Unix timestamp (in seconds)',
  })
  @IsString()
  @IsOptional()
  deadline: number;

  @ApiPropertyOptional({
    type: 'string',
    description: 'Amount for the escrow (in BigInt format, represented as a string)',
  })
  @IsString() // Validate as string, then convert to BigInt later
  @isValidBigInt()
  @IsOptional()
  amount: string;

  @ApiPropertyOptional({
    description: 'Telegram link for communication',
  })
  @IsString()
  @IsOptional()
  telegramLink: string;

  @ApiPropertyOptional({
    description: 'Materials submitted for the escrow',
  })
  @IsString()
  @IsOptional()
  materials: string;

  @ApiPropertyOptional({
    description: 'Detailed description of the escrow',
  })
  @IsString()
  @IsOptional()
  description: string;

  @ApiPropertyOptional({
    description: 'Public key of the escrow wallet (as base58)',
  })
  @IsString()
  @IsOptional()
  escrowAddress: string;

  @ApiPropertyOptional({
    description: 'Public key of the freelancer (as base58)',
  })
  @IsString()
  @IsOptional()
  freelancerAddress: string;

  @ApiPropertyOptional({
    description: 'Intended recipient for direct contracts (filter by recipient)',
  })
  @IsString()
  @IsOptional()
  recipientAddress: string;

  @ApiPropertyOptional({
    description: 'Indicates whether the escrow is private',
  })
  @IsString()
  @IsOptional()
  private: boolean;

  @ApiPropertyOptional({
    description: 'Submission',
  })
  @IsString()
  @IsOptional()
  submission: string;

  @ApiPropertyOptional({
    description: 'Indicates whether the escrow has been checked',
  })
  @IsBooleanString()
  @IsOptional()
  checked: boolean;

  @ApiPropertyOptional({
    description: 'Signature for the escrow',
  })
  @IsString()
  @IsOptional()
  signature: string;

  @ApiPropertyOptional({
    description: 'Status of the escrow contract',
    example: EscrowStatus.Pending,
    enum: EscrowStatus,
  })
  @IsString()
  @IsOptional()
  status: string;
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
