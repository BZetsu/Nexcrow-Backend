import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { UpdateNotificationDto } from './dto/update-notification.dto';
import { FilterNotificationWithPaginationDto } from './dto/filter-notification.dto';
import {
  ApiTags,
  ApiOperation,
  ApiOkResponse,
  ApiBadRequestResponse,
  ApiInternalServerErrorResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { Auth, CurrentUser } from 'src/common/decorators/auth.decorator';
import { UniqueIdDTO } from 'src/common/dtos/unique_id.dto';
import { IUserDocument } from 'src/user/user.interface';

@Controller('notification')
@ApiTags('Notification')
@ApiOkResponse({ description: 'Success' })
@ApiBadRequestResponse({ description: 'Invalid Parameters' })
@ApiInternalServerErrorResponse({ description: 'Internal Server Error' })
@ApiUnauthorizedResponse({ description: 'Unauthorized' })
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new notification' })
  @Auth()
  async create(
    @Body() createNotificationDto: CreateNotificationDto,
    @CurrentUser() auth: IUserDocument,
  ) {
    createNotificationDto.sender = auth.id;
    return await this.notificationService.create(createNotificationDto);
  }

  @Get()
  @ApiOperation({ summary: 'Retrieve all notifications with pagination' })
  async findAll(@Query() filter: FilterNotificationWithPaginationDto) {
    return await this.notificationService.findAll(filter);
  }

  @Get('/:id')
  @ApiOperation({ summary: 'Retrieve a notification by ID' })
  async findOne(@Param() uniqueIdDTO: UniqueIdDTO) {
    return await this.notificationService.findOne({ _id: uniqueIdDTO.id });
  }

  // @Patch('/:id')
  // @ApiOperation({ summary: 'Update an existing notification' })
  // @Auth()
  // async update(
  //   @Param() uniqueIdDTO: UniqueIdDTO,
  //   @Body() updateNotificationDto: UpdateNotificationDto,
  // ) {
  //   return await this.notificationService.update(uniqueIdDTO.id, updateNotificationDto);
  // }

  @Delete('/:id')
  @ApiOperation({ summary: 'Delete a notification' })
  @Auth()
  async remove(@Param() uniqueIdDTO: UniqueIdDTO) {
    return await this.notificationService.remove(uniqueIdDTO.id);
  }
}
