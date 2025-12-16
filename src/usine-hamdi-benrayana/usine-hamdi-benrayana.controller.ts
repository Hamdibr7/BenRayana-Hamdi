import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Patch,
  Delete,
  UseInterceptors,
} from '@nestjs/common';

import { UsineHamdiBenrayanaService } from './usine-hamdi-benrayana.service';
import { CreateUsineHamdiBenrayanaDto } from './dto/create-usine-hamdi-benrayana.dto';
import { UpdateUsineHamdiBenrayanaDto } from './dto/update-usine-hamdi-benrayana.dto';
import { UsineStatutHamdiBenrayanaInterceptor } from './usine-statut-hamdi-benrayana.interceptor';

@Controller('usine-hamdi-benrayana')
@UseInterceptors(UsineStatutHamdiBenrayanaInterceptor)
export class UsineHamdiBenrayanaController {
  constructor(
    private readonly service: UsineHamdiBenrayanaService,
  ) {}

  // CREATE
  @Post()
  create(@Body() dto: CreateUsineHamdiBenrayanaDto) {
    return this.service.create(dto);
  }

  // READ ALL
  @Get()
  findAll() {
    return this.service.findAll();
  }

  // READ ONE
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  // UPDATE
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateUsineHamdiBenrayanaDto,
  ) {
    return this.service.update(id, dto);
  }

  // DELETE
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
