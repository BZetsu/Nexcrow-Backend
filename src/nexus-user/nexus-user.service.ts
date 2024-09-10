import { Injectable } from '@nestjs/common';
import { CreateNexusUserDto } from './dto/create-nexus-user.dto';
import { UpdateNexusUserDto } from './dto/update-nexus-user.dto';

@Injectable()
export class NexusUserService {
  create(createNexusUserDto: CreateNexusUserDto) {
    return 'This action adds a new nexusUser';
  }

  findAll() {
    return `This action returns all nexusUser`;
  }

  findOne(id: number) {
    return `This action returns a #${id} nexusUser`;
  }

  update(id: number, updateNexusUserDto: UpdateNexusUserDto) {
    return `This action updates a #${id} nexusUser`;
  }

  remove(id: number) {
    return `This action removes a #${id} nexusUser`;
  }
}
