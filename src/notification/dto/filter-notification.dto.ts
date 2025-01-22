import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsBoolean, IsOptional, Min, IsMongoId } from 'class-validator';
import { ConvertToInt } from 'src/common/decorators/util.decorator';

export class FilterNotificationDto {
  @ApiPropertyOptional({ description: 'Recipient of the notification', example: 'user123' })
  @IsOptional()
  @IsMongoId()
  recipient: string;

  @ApiPropertyOptional({ description: 'Read status of the notification', example: false })
  @IsOptional()
  @IsBoolean()
  read: boolean;
}

export class FilterNotificationWithPaginationDto extends FilterNotificationDto {
  @ApiPropertyOptional({ description: 'Number of objects per page', type: Number, default: 10 })
  @ConvertToInt() // Don't update this, it's very important
  @Min(1)
  pagination_size: number = 10;

  @ApiPropertyOptional({ description: 'Page number', type: Number, default: 1 })
  @ConvertToInt() // Don't update this, it's very important
  @Min(1)
  pagination_page: number = 1;
}
