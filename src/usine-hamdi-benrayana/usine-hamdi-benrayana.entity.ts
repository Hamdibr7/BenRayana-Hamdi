import {
  Entity,
  Column,
  ObjectIdColumn,
  BeforeInsert,
} from 'typeorm';

@Entity()
export class UsineHamdiBenrayana {
  @ObjectIdColumn()
  id: string;

  @Column()
  nom: string;

  @Column()
  dateConstruction: Date;

  @Column()
  statut: boolean;

  @Column()
  nbrEmploye: number;

  // ✅ HOOK demandé dans le test
  @BeforeInsert()
  addTenEmployees() {
    this.nbrEmploye += 10;
  }
}
