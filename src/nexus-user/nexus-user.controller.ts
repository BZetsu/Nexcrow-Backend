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
  ConflictException,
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
  async initUser(@Body() createNexusUserDto: CreateNexusUserDto) {
    // const isDuplicate = await this.nexusUserService.findOne({ userId: createNexusUserDto.userId });
    // if (isDuplicate) throw new ConflictException('UserId already exists');

    return this.nexusUserService.create(createNexusUserDto);
  }

  @Get('/:userId')
  @ApiOperation({ summary: 'Find a user by its userId' })
  async findOne(@Param('userId') userId: string) {
    const data = await this.nexusUserService.findOne({ userId });
    if (!data) throw new NotFoundException('Nexus user not found');

    return data;
  }

  @Get()
  @ApiOperation({ summary: 'Search through all Nexus users with pagination' })
  async findAll(@Query() filter: FilterNexusUserDto) {
    return await this.nexusUserService.findAll(filter);
  }

  @Patch('/:userId')
  @ApiOperation({ summary: 'Update a Nexus user' })
  async updateUser(@Param('userId') userId: string, @Body() updateNexusUser: UpdateNexusUserDto) {
    const data = await this.nexusUserService.findOne({ userId });
    if (!data) throw new NotFoundException('Nexus user not found');

    return await this.nexusUserService.update(data.id, updateNexusUser);
  }

  @Delete('close/:userId')
  @ApiOperation({ summary: 'Close and delete a Nexus user account' })
  async closeUser(@Param('userId') userId: string) {
    const data = await this.nexusUserService.findOne({ userId });
    if (!data) throw new NotFoundException('Nexus user not found');

    return this.nexusUserService.remove(data.id);
  }
}
