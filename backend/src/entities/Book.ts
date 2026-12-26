import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

/** Table: books */
@Entity("books")
export class Book {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 255 })
  titleEn!: string;

  @Column({ type: "varchar", length: 255 })
  titleNe!: string;

  @Column({ type: "text" })
  descriptionEn!: string;

  @Column({ type: "text" })
  descriptionNe!: string;

  @Column({ type: "varchar", length: 255 })
  author!: string;

  /** Price in NPR */
  @Column({ type: "int" })
  price!: number;

  @Column({ type: "varchar", length: 500, default: "" })
  image!: string;

  @Column({ type: "int", default: 0 })
  stock!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
