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

  // escrow Apply - Store description, escrowAddress, and escrow
  @Post('apply')
  @ApiOperation({ summary: 'escrow apply to an escrow' })
  async escrowApply(@Body() createEscrowDto: CreateEscrowDto) {
    const isDuplicate = await this.escrowService.findOne({
      escrowAddress: createEscrowDto.escrowAddress,
    });

    // if (isDuplicate) throw new ConflictException('escrow address already exists');
    if (isDuplicate) {
      const escrow = await this.escrowService.update(isDuplicate.id, createEscrowDto);
      return {
        message: 'Escrow updated successfully',
        data: escrow,
      };
    }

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
      escrowAddress: initEscrowDto.escrowAddress,
    });

    // if (!escrowToUpdate) throw new NotFoundException('Escrow does not exist');
    if (!escrowToUpdate) {
      const escrow = await this.escrowService.create(initEscrowDto);
      return {
        message: 'Escrow created successfully',
        data: escrow,
      };
    }

    const escrow = await this.escrowService.update(escrowToUpdate.id, initEscrowDto);
    return {
      message: 'Escrow initialized successfully',
      data: escrow,
    };
  }

  // Submit Escrow Materials (materials added)
  @Post('submit/:escrowAddress')
  @ApiOperation({ summary: 'Submit materials for an escrow' })
  async submitEscrowMaterials(
    @Param('escrowAddress') escrowAddress: string,
    @Body() submitDto: SubmitEscrowMaterialsDto,
  ) {
    const escrowToUpdate = await this.escrowService.findOne({
      escrowAddress,
    });
    if (!escrowToUpdate) throw new NotFoundException('Escrow does not exist');

    const escrow = await this.escrowService.update(escrowToUpdate.id, submitDto);
    return {
      message: 'Materials for escrow submitted successfully',
      data: escrow,
    };
  }

  @Get('/:escrowAddress')
  @ApiOperation({ summary: 'Find an escrow by its escrow address' })
  async findOne(@Param('escrowAddress') escrowAddress: string) {
    const data = await this.escrowService.findOne({ escrowAddress });
    if (!data) throw new NotFoundException('Escrow not found');

    return data;
  }

  @Get()
  @ApiOperation({ summary: 'Search through all escrows with pagination' })
  async findAll(@Query() filter: FilterEscrowDto) {
    return await this.escrowService.findAll(filter);
  }

  // Update Escrow (e.g. deadline, telegram_link, private)
  @Patch('update/:escrowAddress')
  @ApiOperation({ summary: 'Update an escrow' })
  async updateEscrow(
    @Param('escrowAddress') escrowAddress: string,
    @Body() updateEscrowDto: UpdateEscrowDto,
  ) {
    const escrowToUpdate = await this.escrowService.findOne({
      escrowAddress,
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
  @Delete('cancel/:escrowAddress')
  @ApiOperation({ summary: 'Cancel an escrow' })
  async cancelEscrow(@Param('escrowAddress') escrowAddress: string) {
    const escrowToDelete = await this.escrowService.findOne({
      escrowAddress,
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
