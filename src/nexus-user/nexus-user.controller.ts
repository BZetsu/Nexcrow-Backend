import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { NexusUserService } from './nexus-user.service';
import { CreateNexusUserDto } from './dto/create-nexus-user.dto';
import { UpdateNexusUserDto } from './dto/update-nexus-user.dto';

@Controller('nexus-user')
export class NexusUserController {
  constructor(private readonly nexusUserService: NexusUserService) {}

  @Post()
  create(@Body() createNexusUserDto: CreateNexusUserDto) {
    return this.nexusUserService.create(createNexusUserDto);
  }

  @Get()
  findAll() {
    return this.nexusUserService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.nexusUserService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateNexusUserDto: UpdateNexusUserDto) {
    return this.nexusUserService.update(+id, updateNexusUserDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.nexusUserService.remove(+id);
  }
}
