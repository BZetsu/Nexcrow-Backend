import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Post,
  Patch,
  Query,
  ForbiddenException,
} from '@nestjs/common';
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
import { FilterEscrowWithPaginationDto } from './dto/filter-escrow.dto';
import { FreelancerService } from './freelancer.service';
import { CreateFreelancerDto } from './dto/create-freelancer.dto';
import { DurableApprovalService } from './durable-approval.service';
import { StoreDurableApprovalDto } from './dto/store-durable-approval.dto';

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
  constructor(
    private readonly escrowService: EscrowService,
    private readonly freelancerService: FreelancerService,
    private readonly durableApprovalService: DurableApprovalService,
  ) {}

  // escrow Apply - Store description, escrowAddress, and escrow
  @Post('apply')
  @ApiOperation({ summary: 'Freelancer apply to an escrow (with auto-approval support)' })
  async escrowApply(@Body() createFreelancerDto: CreateFreelancerDto) {
    const isDuplicate = await this.freelancerService.findOne({
      applicationAddress: createFreelancerDto.applicationAddress,
    });
    if (isDuplicate) throw new ForbiddenException('Application address already exists');

    // Check if this is a direct contract with auto-approval
    const isDirectContract = !!createFreelancerDto.freelancerAddress;
    const shouldAutoApprove = createFreelancerDto.autoApproved === true && isDirectContract;

    if (shouldAutoApprove) {
      console.log(`🎯 Auto-approving direct contract invitation: ${createFreelancerDto.applicationAddress}`);

      try {
        // Create application with approved status
        const application = await this.freelancerService.create({
          ...createFreelancerDto,
          status: 'approved',
          approvedAt: new Date(),
        });

        // Update escrow status to active
        const escrowToUpdate = await this.escrowService.findOne({
          escrowAddress: createFreelancerDto.escrowAddress,
        });

        if (escrowToUpdate) {
          await this.escrowService.update((escrowToUpdate as any)._id || (escrowToUpdate as any).id, {
            status: 'active',
            startedAt: new Date(),
          });
        }

        console.log(`✅ Auto-approval successful: ${createFreelancerDto.applicationAddress}`);

        return {
          message: 'Direct contract accepted and started successfully!',
          data: application,
          autoApproved: true,
        };
      } catch (error) {
        console.error('Auto-approval failed:', error);

        // Fallback to pending
        const application = await this.freelancerService.create({
          ...createFreelancerDto,
          status: 'pending',
        });

        return {
          message: 'Application created but auto-approval failed. Set to pending.',
          data: application,
          autoApproved: false,
        };
      }
    }

    // Normal flow: pending application
    const escrow = await this.freelancerService.create({
      ...createFreelancerDto,
      status: 'pending',
    });

    return {
      message: 'Freelancer applied successfully',
      data: escrow,
    };
  }

  // Initialize Escrow
  @Post('init')
  @ApiOperation({ summary: 'Initialize an escrow' })
  async initEscrow(@Body() initEscrowDto: InitEscrowDto) {
    const escrow = await this.escrowService.create(initEscrowDto);
    return {
      message: 'Escrow initialized successfully',
      data: escrow,
    };
  }

  // 🔐 Store Durable Approval (for instant approval on direct contracts)
  @Post('store-durable-approval')
  @ApiOperation({ summary: 'Store pre-signed approval transaction (durable nonce)' })
  async storeDurableApproval(@Body() dto: StoreDurableApprovalDto) {
    try {
      const approval = await this.durableApprovalService.storeDurableApproval(dto);
      
      return {
        success: true,
        message: 'Durable approval stored successfully',
        data: {
          applicationAddress: approval.applicationAddress,
          escrowAddress: approval.escrowAddress,
          nonceAccount: approval.nonceAccount,
          // encryptedTransaction is never returned for security!
        },
      };
    } catch (error) {
      console.error('Error storing durable approval:', error);
      throw new BadRequestException('Failed to store durable approval');
    }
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

    const escrow = await this.escrowService.update((escrowToUpdate as any)._id || (escrowToUpdate as any).id, submitDto);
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
  async findAll(@Query() filter: FilterEscrowWithPaginationDto) {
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

    const updatedEscrow = await this.escrowService.update((escrowToUpdate as any)._id || (escrowToUpdate as any).id, updateEscrowDto);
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

    const deletedEscrow = await this.escrowService.remove((escrowToDelete as any)._id || (escrowToDelete as any).id);
    if (!deletedEscrow) throw new BadRequestException('Unable to cancel escrow');

    return {
      message: 'Escrow cancelled successfully',
      data: deletedEscrow,
    };
  }
}
