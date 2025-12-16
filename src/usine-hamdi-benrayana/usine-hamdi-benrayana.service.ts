import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { ObjectId } from 'mongodb'; // ✅ ICI
import { UsineHamdiBenrayana } from './usine-hamdi-benrayana.entity';
import { CreateUsineHamdiBenrayanaDto } from './dto/create-usine-hamdi-benrayana.dto';
import { UpdateUsineHamdiBenrayanaDto } from './dto/update-usine-hamdi-benrayana.dto';


@Injectable()
export class UsineHamdiBenrayanaService {
  constructor(
    @InjectRepository(UsineHamdiBenrayana)
    private repo: MongoRepository<UsineHamdiBenrayana>,
  ) {}

  create(dto: CreateUsineHamdiBenrayanaDto) {
    return this.repo.save(this.repo.create(dto));
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: string) {
  if (!ObjectId.isValid(id)) {
    throw new NotFoundException('Invalid MongoDB id');
  }

  const usine = await this.repo.findOneBy({
    _id: new ObjectId(id),
  });

  if (!usine) {
    throw new NotFoundException('Usine not found');
  }

  return usine;
}


  update(id: string, dto: UpdateUsineHamdiBenrayanaDto) {
    return this.repo.update(new ObjectId(id) as any, dto);
  }

  remove(id: string) {
    return this.repo.delete(new ObjectId(id) as any);
  }
}
