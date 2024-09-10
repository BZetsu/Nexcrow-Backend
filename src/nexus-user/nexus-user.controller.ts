import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  NotFoundException,
  Query,
} from '@nestjs/common';
import { NexusUserService } from './nexus-user.service';
import { CreateNexusUserDto } from './dto/create-nexus-user.dto';
import { UpdateNexusUserDto } from './dto/update-nexus-user.dto';
import { UniqueIdDTO } from '../common/dtos/unique_id.dto';
import {
  ApiBadRequestResponse,
  ApiInternalServerErrorResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { MESSAGES } from '../common/configs';
import { FilterEscrowDto } from 'src/escrow/dto/filter-escrow.dto';
import { FilterNexusUserDto } from './dto/filter-nexus-user.dto';

@Controller('nexus-user')
@ApiTags('Nexus User')
@ApiOkResponse({ description: 'Success' })
@ApiInternalServerErrorResponse({ description: MESSAGES.INTERNAL_ERROR })
@ApiBadRequestResponse({ description: MESSAGES.BAD_PARAMETERS })
@ApiUnauthorizedResponse({ description: 'Unauthorized' })
export class NexusUserController {
  constructor(private readonly nexusUserService: NexusUserService) {}

  @Post('init')
  @ApiOperation({ summary: 'Initialize a new Nexus user' })
  initUser(@Body() createNexusUserDto: CreateNexusUserDto) {
    return this.nexusUserService.create(createNexusUserDto);
  }

  @Get('/:id')
  @ApiOperation({ summary: 'Find a user by its id' })
  async findOne(@Param() uniqueIdDto: UniqueIdDTO) {
    const data = await this.nexusUserService.findOne({ _id: uniqueIdDto.id });
    if (!data) throw new NotFoundException('Nexus user not found');

    return data;
  }

  @Get()
  @ApiOperation({ summary: 'Search through all Nexus users with pagination' })
  async findAll(@Query() filter: FilterNexusUserDto) {
    return await this.nexusUserService.findAll(filter);
  }

  @Patch('/:id')
  @ApiOperation({ summary: 'Update a Nexus user' })
  async updateUser(@Param() uniqueIdDto: UniqueIdDTO, @Body() updateNexusUser: UpdateNexusUserDto) {
    return await this.nexusUserService.update(uniqueIdDto.id, updateNexusUser);
  }

  @Delete('close/:id')
  @ApiOperation({ summary: 'Close and delete a Nexus user account' })
  closeUser(@Param() uniqueIdDTO: UniqueIdDTO) {
    return this.nexusUserService.remove(uniqueIdDTO.id);
  }
}
