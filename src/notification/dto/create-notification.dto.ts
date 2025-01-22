import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsBoolean, IsOptional, IsMongoId } from 'class-validator';

export class CreateNotificationDto {
  @ApiProperty({ description: 'Title of the notification', example: 'New Message' })
  @IsString()
  title: string;

  @ApiProperty({
    description: 'Body of the notification',
    example: 'You have a new message from John',
  })
  @IsString()
  body: string;

  @ApiProperty({ description: 'Sender of the notification', example: 'system' })
  @IsMongoId()
  sender: string;

  @ApiProperty({ description: 'Recipient of the notification', example: 'user123' })
  @IsMongoId()
  recipient: string;

  @ApiProperty({ description: 'Read status of the notification', example: false })
  @IsBoolean()
  @IsOptional()
  read: boolean;
}
