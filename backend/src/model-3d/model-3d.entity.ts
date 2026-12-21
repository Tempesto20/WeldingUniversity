import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('model_3d')
export class Model3D {
  @PrimaryGeneratedColumn('increment', { name: 'model_id' })
  modelId!: number;

  @Column({
    type: 'varchar',
    length: 200,
    name: 'model_name',
    nullable: false,
  })
  modelName!: string;

  @Column({
    type: 'varchar',
    length: 100,
    name: 'dimensions',
    nullable: true,
  })
  dimensions!: string | null;

  @Column({
    type: 'text',
    name: 'screenshot_path',
    nullable: true,
  })
  screenshotPath!: string | null;

  @Column({
    type: 'text',
    name: 'file_path',
    nullable: true,
  })
  filePath!: string | null;
}