import { Module } from '@nestjs/common';
import { Signature, signatureSchema } from './signature.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { SignatureController } from './signature.controller';
import { SignatureService } from './signature.service';

@Module({
  imports: [MongooseModule.forFeature([{ name: Signature.name, schema: signatureSchema }])],
  controllers: [SignatureController],
  providers: [SignatureService],
})
export class SignatureModule {}
