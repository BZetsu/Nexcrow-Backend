import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class StoreDurableApprovalDto {
  @ApiProperty({
    description: 'Escrow address',
    example: '9xqHHH5NbBvgg1SPXEa5o3xPcmxAdk8FS5xUPzSjxrQ2',
  })
  @IsString()
  @IsNotEmpty()
  escrowAddress: string;

  @ApiProperty({
    description: 'Application address',
    example: '9xqHHH5NbBvgg1SPXEa5o3xPcmxAdk8FS5xUPzSjxrQ3',
  })
  @IsString()
  @IsNotEmpty()
  applicationAddress: string;

  @ApiProperty({
    description: 'Nonce account public key',
    example: '9xqHHH5NbBvgg1SPXEa5o3xPcmxAdk8FS5xUPzSjxrQ4',
  })
  @IsString()
  @IsNotEmpty()
  nonceAccount: string;

  @ApiProperty({
    description: 'Pre-signed transaction (base64 encoded)',
    example: 'AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAg==',
  })
  @IsString()
  @IsNotEmpty()
  serializedTransaction: string;

  @ApiProperty({
    description: 'Client wallet address (for verification)',
    example: '9xqHHH5NbBvgg1SPXEa5o3xPcmxAdk8FS5xUPzSjxrQ1',
  })
  @IsString()
  @IsNotEmpty()
  clientAddress: string;
}
