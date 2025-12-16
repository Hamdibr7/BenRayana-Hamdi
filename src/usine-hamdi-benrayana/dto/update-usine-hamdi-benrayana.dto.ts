import { PartialType } from '@nestjs/mapped-types';
import { CreateUsineHamdiBenrayanaDto } from './create-usine-hamdi-benrayana.dto';

export class UpdateUsineHamdiBenrayanaDto extends PartialType(
  CreateUsineHamdiBenrayanaDto,
) {}
