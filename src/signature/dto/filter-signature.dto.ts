import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, Min } from 'class-validator';
import { ConvertToInt } from 'src/common/decorators/util.decorator';

export class FilterSignatureDto {
  @ApiPropertyOptional({
    description: 'Wallet address',
    type: String,
    example: '0x1234abcd...',
  })
  @IsOptional()
  @IsString()
  address: string;

  @ApiPropertyOptional({
    description: 'Signature string',
    type: String,
    example: '0xabc123...',
  })
  @IsOptional()
  @IsString()
  signature: string;
}

export class FilterSignatureWithPaginationDto extends FilterSignatureDto {
  @ApiPropertyOptional({ description: 'Number of objects per page', type: Number, default: 10 })
  @ConvertToInt()
  @Min(1)
  pagination_size: number = 10;

  @ApiPropertyOptional({ description: 'Page number', type: Number, default: 1 })
  @ConvertToInt()
  @Min(1)
  pagination_page: number = 1;
}
