import { IsBoolean, IsDate, IsInt, IsString, Max, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateUsineHamdiBenrayanaDto {
  @IsString()
  nom: string;

  @Type(() => Date)
  @IsDate()
  dateConstruction: Date;

  @IsBoolean()
  statut: boolean;

  @IsInt()
  @Min(1)
  @Max(100)
  nbrEmploye: number;
}
