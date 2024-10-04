import {
  BadRequestException,
  Body,
  ConflictException,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Post,
  Patch,
  Query,
} from '@nestjs/common';
import { CreateFreelancerDto } from './dto/create-freelancer.dto';
import { FreelancerService } from './freelancer.service';
import { MESSAGES } from '../common/configs';
import { SuccessResponseDTO } from 'src/common/dtos/response.dto';
import {
  ApiBadRequestResponse,
  ApiInternalServerErrorResponse,
  ApiOkResponse,
  ApiTags,
  ApiUnauthorizedResponse,
  ApiOperation,
} from '@nestjs/swagger';
import {
  // InitFreelancerDto,
  // SubmitFreelancerMaterialsDto,
  UpdateFreelancerDto,
} from './dto/update-freelancer.dto';
import { FilterFreelancerDto } from './dto/filter-freelancer.dto';

@Controller('freelancer')
@ApiTags('Freelancer Application')
@ApiOkResponse({
  description: 'Success',
  type: SuccessResponseDTO,
})
@ApiInternalServerErrorResponse({ description: MESSAGES.INTERNAL_ERROR })
@ApiBadRequestResponse({ description: MESSAGES.BAD_PARAMETERS })
@ApiUnauthorizedResponse({ description: 'Unauthorized' })
export class FreelancerController {
  constructor(private readonly freelancerService: FreelancerService) {}

  // // freelancer application Apply - Store description, escrowAddress, and freelancer application
  // @Post('apply')
  // @ApiOperation({ summary: 'Freelancer application apply to an freelancer application' })
  // async freelancerApply(@Body() createFreelancerDto: CreateFreelancerDto) {
  //   const freelancer application = await this.freelancerService.create(createFreelancerDto);
  //   return {
  //     message: 'Freelancer application applied successfully',
  //     data: freelancer application,
  //   };
  // }

  // // Initialize Freelancer application
  // @Post('init')
  // @ApiOperation({ summary: 'Initialize an freelancer application' })
  // async initFreelancer(@Body() initFreelancerDto: InitFreelancerDto) {
  //   const freelancer application = await this.freelancerService.create(initFreelancerDto);
  //   return {
  //     message: 'Freelancer application initialized successfully',
  //     data: freelancer application,
  //   };
  // }

  // // Submit Freelancer application Materials (materials added)
  // @Post('submit/:escrowAddress')
  // @ApiOperation({ summary: 'Submit materials for an freelancer application' })
  // async submitFreelancerMaterials(
  //   @Param('escrowAddress') escrowAddress: string,
  //   @Body() submitDto: SubmitFreelancerMaterialsDto,
  // ) {
  //   const freelancerToUpdate = await this.freelancerService.findOne({
  //     escrowAddress,
  //   });
  //   if (!freelancerToUpdate) throw new NotFoundException('Freelancer application does not exist');

  //   const freelancer application = await this.freelancerService.update(freelancerToUpdate.id, submitDto);
  //   return {
  //     message: 'Materials for freelancer application submitted successfully',
  //     data: freelancer application,
  //   };
  // }

  @Get('/:applicationAddress')
  @ApiOperation({ summary: 'Find a freelancer application by its unique id' })
  async findOne(@Param('applicationAddress') applicationAddress: string) {
    const data = await this.freelancerService.findOne({ applicationAddress });
    if (!data) throw new NotFoundException('Freelancer application not found');

    return data;
  }

  @Get()
  @ApiOperation({ summary: 'Search through all freelancers with pagination' })
  async findAll(@Query() filter: FilterFreelancerDto) {
    return await this.freelancerService.findAll(filter);
  }

  // Update Freelancer application (e.g. deadline, telegram_link, private)
  @Patch('update/:applicationAddress')
  @ApiOperation({ summary: 'Update a freelancer application' })
  async updateFreelancer(
    @Param('applicationAddress') applicationAddress: string,
    @Body() updateFreelancerDto: UpdateFreelancerDto,
  ) {
    const freelancerToUpdate = await this.freelancerService.findOne({ applicationAddress });
    if (!freelancerToUpdate) throw new NotFoundException('Freelancer application does not exist');

    const updatedFreelancer = await this.freelancerService.update(
      freelancerToUpdate.id,
      updateFreelancerDto,
    );
    if (!updatedFreelancer)
      throw new BadRequestException('Unable to update freelancer application');

    return {
      message: 'Freelancer application updated successfully',
      data: updatedFreelancer,
    };
  }

  // // Cancel Freelancer application
  // @Delete('cancel/:escrowAddress')
  // @ApiOperation({ summary: 'Cancel an freelancer application' })
  // async cancelFreelancer(@Param('escrowAddress') escrowAddress: string) {
  //   const freelancerToDelete = await this.freelancerService.findOne({
  //     escrowAddress,
  //   });
  //   if (!freelancerToDelete) throw new NotFoundException('Freelancer application does not exist');

  //   const deletedFreelancer = await this.freelancerService.remove(freelancerToDelete.id);
  //   if (!deletedFreelancer) throw new BadRequestException('Unable to cancel freelancer application');

  //   return {
  //     message: 'Freelancer application cancelled successfully',
  //     data: deletedFreelancer,
  //   };
  // }
}
