import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class CreateSignatureDto {
  @ApiProperty({
    description: 'Signature string',
    type: String,
    example: '0xabc123...',
  })
  @IsString()
  signature: string;

  @ApiProperty({
    description: 'Wallet address',
    type: String,
    example: '0x1234abcd...',
  })
  @IsString()
  address: string;
}
