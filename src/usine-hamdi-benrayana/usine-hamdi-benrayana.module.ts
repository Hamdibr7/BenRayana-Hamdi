import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsineHamdiBenrayana } from './usine-hamdi-benrayana.entity';
import { UsineHamdiBenrayanaService } from './usine-hamdi-benrayana.service';
import { UsineHamdiBenrayanaController } from './usine-hamdi-benrayana.controller';

@Module({
  imports: [TypeOrmModule.forFeature([UsineHamdiBenrayana])],
  controllers: [UsineHamdiBenrayanaController],
  providers: [UsineHamdiBenrayanaService],
})
export class UsineHamdiBenrayanaModule {}
