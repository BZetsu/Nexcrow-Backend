import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  BadRequestException,
} from '@nestjs/common';
import { SignatureService } from './signature.service';
import { CreateSignatureDto } from './dto/create-signature.dto';
import { UpdateSignatureDto } from './dto/update-signature.dto';
import { FilterSignatureWithPaginationDto } from './dto/filter-signature.dto';
import {
  ApiBadRequestResponse,
  ApiInternalServerErrorResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { UniqueIdDTO } from 'src/common/dtos/unique_id.dto';

@Controller('signature')
@ApiTags('Signature')
@ApiOkResponse({ description: 'Success' })
@ApiInternalServerErrorResponse({ description: 'Internal Server Error' })
@ApiBadRequestResponse({ description: 'Invalid Parameters' })
@ApiUnauthorizedResponse({ description: 'Unauthorized' })
export class SignatureController {
  constructor(private readonly signatureService: SignatureService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new signature' })
  // @Auth()
  async create(@Body() createSignatureDto: CreateSignatureDto) {
    const isDuplicate = await this.signatureService.findOne({
      signature: createSignatureDto.signature,
    });
    if (isDuplicate) throw new BadRequestException('Signature already exists');

    return await this.signatureService.create(createSignatureDto);
  }

  @Get()
  @ApiOperation({ summary: 'Retrieve all signatures with pagination' })
  async findAll(@Query() filter: FilterSignatureWithPaginationDto) {
    return await this.signatureService.findAll(filter);
  }

  @Get('/:id')
  @ApiOperation({ summary: 'Retrieve a signature by ID' })
  async findOne(@Param() uniqueIdDTO: UniqueIdDTO) {
    return await this.signatureService.findOne({ _id: uniqueIdDTO.id });
  }

  @Patch('/:id')
  @ApiOperation({ summary: 'Update an existing signature' })
  // @Auth()
  async update(@Param() uniqueIdDTO: UniqueIdDTO, @Body() updateSignatureDto: UpdateSignatureDto) {
    return await this.signatureService.update(uniqueIdDTO.id, updateSignatureDto);
  }

  @Delete('/:id')
  @ApiOperation({ summary: 'Delete a signature' })
  // @Auth()
  async remove(@Param() uniqueIdDTO: UniqueIdDTO) {
    return await this.signatureService.remove(uniqueIdDTO.id);
  }
}
