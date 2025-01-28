import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import {
  IsBoolean,
  IsOptional,
  IsString,
  IsNumber,
  IsMongoId,
  Min,
  IsNumberString,
  IsNotEmpty,
} from 'class-validator';
import { ConvertToInt, isValidBigInt } from 'src/common/decorators/util.decorator';

export class FilterFreelancerDto {
  @ApiPropertyOptional({
    description: 'Name of the contact person for the freelancer',
    example: '',
  })
  @IsString()
  @IsOptional()
  contactName: string;

  @ApiPropertyOptional({
    type: 'number',
    description: 'Freelancer createdAt as a Unix timestamp (in seconds)',
    example: 0,
  })
  @IsNumberString()
  @IsOptional()
  createdAtUTC: number;

  @ApiPropertyOptional({
    type: 'string',
    description: 'Amount for the freelancer (in BigInt format, represented as a string)',
    example: '0', // Representing a large number as a string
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
  // @IsOptional()
  // telegramLink: string;

  // @ApiPropertyOptional({
  //   description: 'Materials submitted for the freelancer',
  //   example: 'Materials for the project...',
  // })
  // @IsString()
  // @IsOptional()
  // materials: string;

  @ApiPropertyOptional({
    description: 'Detailed description of the freelancer',
    example: '',
  })
  @IsString()
  @IsOptional()
  description: string;

  @ApiPropertyOptional({
    description: 'Public key of the freelancer wallet (as base58)',
    example: '',
  })
  @IsString()
  @IsOptional()
  escrowAddress: string;

  @ApiPropertyOptional({
    description: 'Public key of the freelancer (as base58)',
    example: '',
  })
  @IsString()
  @IsOptional()
  freelancerAddress: string;

  // @ApiPropertyOptional({
  //   description: 'Indicates whether the freelancer is private',
  //   example: false,
  // })
  // @IsString()
  // @IsOptional()
  // private: boolean;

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
  @IsNumberString()
  @IsOptional()
  deadline: number;

  @ApiPropertyOptional({
    description: 'Freelancer application time zone',
    example: 'GMT+1',
  })
  @IsString()
  @IsOptional()
  timeZone: string;

  @ApiPropertyOptional({
    description: 'Indicates whether the freelancer has been checked',
    example: false,
  })
  @IsBoolean()
  @IsOptional()
  checked: boolean;

  @ApiPropertyOptional({
    description: 'Signature of the freelancer',
    example: '',
  })
  @IsString()
  @IsOptional()
  signature?: string;
}

export class FilterFreelancerWithPaginationDto extends PartialType(FilterFreelancerDto) {
  @ApiProperty({
    description: 'Freelancer unique identifier.',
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
