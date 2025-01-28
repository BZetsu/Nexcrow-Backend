import { Auth, CurrentUser } from 'src/common/decorators/auth.decorator';
import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, Res } from '@nestjs/common';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { FilterNotificationWithPaginationDto } from './dto/filter-notification.dto';
import { InjectModel } from '@nestjs/mongoose';
import { INotificationDocument } from './notification.interface';
import { IUserDocument } from 'src/user/user.interface';
import { Model } from 'mongoose';
import { Notification } from './notification.schema';
import { NotificationService } from './notification.service';
import { Request, Response } from 'express';
import { UniqueIdDTO } from 'src/common/dtos/unique_id.dto';
import {
  ApiTags,
  ApiOperation,
  ApiOkResponse,
  ApiBadRequestResponse,
  ApiInternalServerErrorResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { NexusUserService } from 'src/nexus-user/nexus-user.service';

@Controller('notification')
@ApiTags('Notification')
@ApiOkResponse({ description: 'Success' })
@ApiBadRequestResponse({ description: 'Invalid Parameters' })
@ApiInternalServerErrorResponse({ description: 'Internal Server Error' })
@ApiUnauthorizedResponse({ description: 'Unauthorized' })
export class NotificationController {
  constructor(
    private readonly notificationService: NotificationService,
    @InjectModel(Notification.name)
    private readonly notificationModel: Model<INotificationDocument>,
    private readonly nexusUserService: NexusUserService,
  ) {}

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

  @Get('/events/:address')
  @ApiOperation({ summary: 'Stream events to the client' })
  async streamEvents(@Req() req: Request, @Res() res: Response, @Param('address') address: string) {
    const user = await this.nexusUserService.findOne({
      address,
    });
    if (!user) {
      res.status(404).send('User not found');
      return;
    }

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    res.write(`data: Connection established\n\n`);

    const changeStream = this.notificationModel.watch();
    this.notificationService.watchTableChanges(res, changeStream, user.id);

    req.on('close', () => {
      changeStream.close();
      res.end();
    });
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
