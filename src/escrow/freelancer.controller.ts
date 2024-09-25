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
@ApiTags('Freelancer')
@ApiOkResponse({
  description: 'Success',
  type: SuccessResponseDTO,
})
@ApiInternalServerErrorResponse({ description: MESSAGES.INTERNAL_ERROR })
@ApiBadRequestResponse({ description: MESSAGES.BAD_PARAMETERS })
@ApiUnauthorizedResponse({ description: 'Unauthorized' })
export class FreelancerController {
  constructor(private readonly freelancerService: FreelancerService) {}

  // // freelancer Apply - Store description, escrowAddress, and freelancer
  // @Post('apply')
  // @ApiOperation({ summary: 'Freelancer apply to an freelancer' })
  // async freelancerApply(@Body() createFreelancerDto: CreateFreelancerDto) {
  //   const freelancer = await this.freelancerService.create(createFreelancerDto);
  //   return {
  //     message: 'Freelancer applied successfully',
  //     data: freelancer,
  //   };
  // }

  // // Initialize Freelancer
  // @Post('init')
  // @ApiOperation({ summary: 'Initialize an freelancer' })
  // async initFreelancer(@Body() initFreelancerDto: InitFreelancerDto) {
  //   const freelancer = await this.freelancerService.create(initFreelancerDto);
  //   return {
  //     message: 'Freelancer initialized successfully',
  //     data: freelancer,
  //   };
  // }

  // // Submit Freelancer Materials (materials added)
  // @Post('submit/:escrowAddress')
  // @ApiOperation({ summary: 'Submit materials for an freelancer' })
  // async submitFreelancerMaterials(
  //   @Param('escrowAddress') escrowAddress: string,
  //   @Body() submitDto: SubmitFreelancerMaterialsDto,
  // ) {
  //   const freelancerToUpdate = await this.freelancerService.findOne({
  //     escrowAddress,
  //   });
  //   if (!freelancerToUpdate) throw new NotFoundException('Freelancer does not exist');

  //   const freelancer = await this.freelancerService.update(freelancerToUpdate.id, submitDto);
  //   return {
  //     message: 'Materials for freelancer submitted successfully',
  //     data: freelancer,
  //   };
  // }

  @Get('/:id')
  @ApiOperation({ summary: 'Find a freelancer by its unique id' })
  async findOne(@Param('id') id: string) {
    const data = await this.freelancerService.findOne({ _id: id });
    if (!data) throw new NotFoundException('Freelancer not found');

    return data;
  }

  @Get()
  @ApiOperation({ summary: 'Search through all freelancers with pagination' })
  async findAll(@Query() filter: FilterFreelancerDto) {
    return await this.freelancerService.findAll(filter);
  }

  // // Update Freelancer (e.g. deadline, telegram_link, private)
  // @Patch('update/:escrowAddress')
  // @ApiOperation({ summary: 'Update a freelancer' })
  // async updateFreelancer(
  //   @Param('escrowAddress') escrowAddress: string,
  //   @Body() updateFreelancerDto: UpdateFreelancerDto,
  // ) {
  //   const freelancerToUpdate = await this.freelancerService.findOne({
  //     escrowAddress,
  //   });
  //   if (!freelancerToUpdate) throw new NotFoundException('Freelancer does not exist');

  //   const updatedFreelancer = await this.freelancerService.update(
  //     freelancerToUpdate.id,
  //     updateFreelancerDto,
  //   );
  //   if (!updatedFreelancer) throw new BadRequestException('Unable to update freelancer');

  //   return {
  //     message: 'Freelancer updated successfully',
  //     data: updatedFreelancer,
  //   };
  // }

  // // Cancel Freelancer
  // @Delete('cancel/:escrowAddress')
  // @ApiOperation({ summary: 'Cancel an freelancer' })
  // async cancelFreelancer(@Param('escrowAddress') escrowAddress: string) {
  //   const freelancerToDelete = await this.freelancerService.findOne({
  //     escrowAddress,
  //   });
  //   if (!freelancerToDelete) throw new NotFoundException('Freelancer does not exist');

  //   const deletedFreelancer = await this.freelancerService.remove(freelancerToDelete.id);
  //   if (!deletedFreelancer) throw new BadRequestException('Unable to cancel freelancer');

  //   return {
  //     message: 'Freelancer cancelled successfully',
  //     data: deletedFreelancer,
  //   };
  // }
}
