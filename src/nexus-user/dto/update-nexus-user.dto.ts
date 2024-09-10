import { PartialType } from '@nestjs/swagger';
import { CreateNexusUserDto } from './create-nexus-user.dto';

export class UpdateNexusUserDto extends PartialType(CreateNexusUserDto) {}
