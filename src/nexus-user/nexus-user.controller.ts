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

  @Get('/resolve/:identifier')
  @ApiOperation({
    summary: 'Resolve username or wallet address to wallet address',
    description: 'Accepts either a username (e.g., "john") or a wallet address and returns the wallet address',
  })
  async resolveIdentifier(@Param('identifier') identifier: string) {
    const trimmed = identifier.trim();

    // Check if it's already a wallet address (Solana addresses are 32-44 chars, base58)
    const looksLikeWallet = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(trimmed);

    if (looksLikeWallet) {
      return {
        success: true,
        walletAddress: trimmed,
      };
    }

    // It's a username - look it up (with caching via service)
    const user = await this.nexusUserService.findOne({
      name: new RegExp(`^${trimmed}$`, 'i'),
    });

    if (!user || !user.address) {
      throw new NotFoundException(`User "${trimmed}" not found or has no wallet address`);
    }

    return {
      success: true,
      walletAddress: user.address,
    };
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
