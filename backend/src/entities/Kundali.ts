import {
  Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn, type Relation,
} from "typeorm";
import { User } from "./User.js";

export type Gender = "male" | "female" | "other";

/** Table: kundalis */
@Entity("kundalis")
export class Kundali {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "int", nullable: true })
  userId!: number | null;

  @ManyToOne(() => User, { nullable: true, onDelete: "SET NULL" })
  @JoinColumn({ name: "userId" })
  user!: Relation<User> | null;

  @Column({ type: "varchar", length: 100 })
  name!: string;

  @Column({ type: "enum", enum: ["male", "female", "other"] })
  gender!: Gender;

  /** YYYY-MM-DD */
  @Column({ type: "varchar", length: 10 })
  dob!: string;

  /** HH:mm */
  @Column({ type: "varchar", length: 5 })
  tob!: string;

  @Column({ type: "varchar", length: 255 })
  place!: string;

  @Column({ type: "json", nullable: true })
  result!: Record<string, unknown> | null;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
