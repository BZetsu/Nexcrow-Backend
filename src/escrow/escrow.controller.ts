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
import { CreateEscrowDto } from './dto/create-escrow.dto';
import { EscrowService } from './escrow.service';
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
import { InitEscrowDto, SubmitEscrowMaterialsDto, UpdateEscrowDto } from './dto/update-escrow.dto';
import { throwError } from 'rxjs';
import { FilterEscrowDto } from './dto/filter-escrow.dto';

@Controller('escrow')
@ApiTags('Escrow')
@ApiOkResponse({
  description: 'Success',
  type: SuccessResponseDTO,
})
@ApiInternalServerErrorResponse({ description: MESSAGES.INTERNAL_ERROR })
@ApiBadRequestResponse({ description: MESSAGES.BAD_PARAMETERS })
@ApiUnauthorizedResponse({ description: 'Unauthorized' })
export class EscrowController {
  constructor(private readonly escrowService: EscrowService) {}

  // Freelancer Apply - Store description, freelancerAddress, and escrow
  @Post('apply')
  @ApiOperation({ summary: 'Freelancer apply to an escrow' })
  async freelancerApply(@Body() createEscrowDto: CreateEscrowDto) {
    const isDuplicate = await this.escrowService.findOne({
      freelancerAddress: createEscrowDto.freelancerAddress,
    });
    if (isDuplicate) throw new ConflictException('Freelancer address already exists');

    const escrow = await this.escrowService.create(createEscrowDto);
    return {
      message: 'Escrow created successfully',
      data: escrow,
    };
  }

  // Initialize Escrow
  @Post('init')
  @ApiOperation({ summary: 'Initialize an escrow' })
  async initEscrow(@Body() initEscrowDto: InitEscrowDto) {
    const escrowToUpdate = await this.escrowService.findOne({
      freelancerAddress: initEscrowDto.freelancerAddress,
    });
    if (!escrowToUpdate) throw new NotFoundException('Escrow does not exist');

    const escrow = await this.escrowService.update(escrowToUpdate.id, initEscrowDto);
    return {
      message: 'Escrow initialized successfully',
      data: escrow,
    };
  }

  // Submit Escrow Materials (materials added)
  @Post('submit/:freelancerAddress')
  @ApiOperation({ summary: 'Submit materials for an escrow' })
  async submitEscrowMaterials(
    @Param('freelancerAddress') freelancerAddress: string,
    @Body() submitDto: SubmitEscrowMaterialsDto,
  ) {
    const escrowToUpdate = await this.escrowService.findOne({
      freelancerAddress,
    });
    if (!escrowToUpdate) throw new NotFoundException('Escrow does not exist');

    const escrow = await this.escrowService.update(escrowToUpdate.id, submitDto);
    return {
      message: 'Materials for escrow submitted successfully',
      data: escrow,
    };
  }

  @Get('/:freelancerAddress')
  @ApiOperation({ summary: 'Find an escrow by its freelancer address' })
  async findOne(@Param('freelancerAddress') freelancerAddress: string) {
    const data = await this.escrowService.findOne({ freelancerAddress });
    if (!data) throw new NotFoundException('Escrow not found');

    return data;
  }

  @Get()
  @ApiOperation({ summary: 'Search through all escrows with pagination' })
  async findAll(@Query() filter: FilterEscrowDto) {
    return await this.escrowService.findAll(filter);
  }

  // Update Escrow (e.g. deadline, telegram_link, private)
  @Patch('update/:freelancerAddress')
  @ApiOperation({ summary: 'Update an escrow' })
  async updateEscrow(
    @Param('freelancerAddress') freelancerAddress: string,
    @Body() updateEscrowDto: UpdateEscrowDto,
  ) {
    const escrowToUpdate = await this.escrowService.findOne({
      freelancerAddress,
    });
    if (!escrowToUpdate) throw new NotFoundException('Escrow does not exist');

    const updatedEscrow = await this.escrowService.update(escrowToUpdate.id, updateEscrowDto);
    if (!updatedEscrow) throw new BadRequestException('Unable to update escrow');

    return {
      message: 'Escrow updated successfully',
      data: updatedEscrow,
    };
  }

  // Cancel Escrow
  @Delete('cancel/:freelancerAddress')
  @ApiOperation({ summary: 'Cancel an escrow' })
  async cancelEscrow(@Param('freelancerAddress') freelancerAddress: string) {
    const escrowToDelete = await this.escrowService.findOne({
      freelancerAddress,
    });
    if (!escrowToDelete) throw new NotFoundException('Escrow does not exist');

    const deletedEscrow = await this.escrowService.remove(escrowToDelete.id);
    if (!deletedEscrow) throw new BadRequestException('Unable to cancel escrow');

    return {
      message: 'Escrow cancelled successfully',
      data: deletedEscrow,
    };
  }
}
