import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsineHamdiBenrayanaModule } from './usine-hamdi-benrayana/usine-hamdi-benrayana.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mongodb',
      host: 'localhost',
      port: 27017,
      database: 'UsineTest',
      autoLoadEntities: true,
      synchronize: true,
    }),
    UsineHamdiBenrayanaModule,
  ],
})
export class AppModule {}
