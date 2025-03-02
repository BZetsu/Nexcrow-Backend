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
import { AddPointsDto, UpdateNexusUserDto } from './dto/update-nexus-user.dto';
import {
  ApiBadRequestResponse,
  ApiInternalServerErrorResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { MESSAGES } from '../common/configs';
import { FilterNexusUserWithPaginationDto } from './dto/filter-nexus-user.dto';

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
    const isDuplicate = await this.nexusUserService.findOne({
      address: createNexusUserDto.address,
    });
    if (isDuplicate) throw new ConflictException('Anchor wallet address already exists');

    const isTwitterDuplicate = await this.nexusUserService.findOne({
      twitter: createNexusUserDto.twitter,
    });
    if (isTwitterDuplicate) throw new ConflictException('Twitter username already exists');

    return this.nexusUserService.create(createNexusUserDto);
  }

  @Get('/:address')
  @ApiOperation({ summary: 'Find a user by its anchor wallet address' })
  async findOne(@Param('address') address: string) {
    const data = await this.nexusUserService.findOne({ address });
    if (!data) throw new NotFoundException('Nexus user not found');

    return data;
  }

  @Post('/add-points/:address')
  @ApiOperation({ summary: 'Add points to user' })
  async addPoints(@Param('address') address: string, @Body() body: AddPointsDto) {
    const user = await this.nexusUserService.findOne({
      address,
    });
    if (!user) throw new ConflictException('User with anchor wallet address does not exist');

    user.points += body.points;
    await user.save();

    return user;
  }

  @Get()
  @ApiOperation({ summary: 'Search through all Nexus users with pagination' })
  async findAll(@Query() filter: FilterNexusUserWithPaginationDto) {
    return await this.nexusUserService.findAll(filter);
  }

  @Patch('/:address')
  @ApiOperation({ summary: 'Update a Nexus user' })
  async updateUser(
    @Param('address') address: string,
    @Body() updateNexusUserDto: UpdateNexusUserDto,
  ) {
    const data = await this.nexusUserService.findOne({ address });
    // if (!data) throw new NotFoundException('Nexus user not found');
    if (!data) return await this.nexusUserService.create({ address, ...updateNexusUserDto });

    if (updateNexusUserDto.twitter) {
      const isTwitterDuplicate = await this.nexusUserService.findOne({
        twitter: updateNexusUserDto.twitter,
      });
      if (isTwitterDuplicate) throw new ConflictException('Twitter username already exists');
    }

    return await this.nexusUserService.update(data.id, updateNexusUserDto);
  }

  @Delete('close/:address')
  @ApiOperation({ summary: 'Close and delete a Nexus user account' })
  async closeUser(@Param('address') address: string) {
    const data = await this.nexusUserService.findOne({ address });
    if (!data) throw new NotFoundException('Nexus user not found');

    return this.nexusUserService.remove(data.id);
  }
}
