import {
  Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn,
  type Relation,
} from "typeorm";
import { User } from "./User.js";

export type AppointmentType = "text" | "video";
export type AppointmentStatus = "pending" | "confirmed" | "cancelled" | "rejected" | "completed";

@Entity("appointments")
export class Appointment {
  @PrimaryGeneratedColumn() id!: number;
  @Column({ type: "int" }) userId!: number;
  @ManyToOne(() => User, { onDelete: "CASCADE" })
  @JoinColumn({ name: "userId" }) user!: Relation<User>;
  @Column({ type: "int", nullable: true }) astrologerId!: number | null;
  @ManyToOne(() => User, { nullable: true, onDelete: "SET NULL" })
  @JoinColumn({ name: "astrologerId" }) astrologer!: Relation<User> | null;
  @Column({ type: "enum", enum: ["text", "video"] }) type!: AppointmentType;
  @Column({ type: "varchar", length: 10 }) date!: string;
  @Column({ type: "varchar", length: 5 }) slot!: string;
  @Column({ type: "text" }) note!: string;
  @Column({ type: "enum", enum: ["pending", "confirmed", "cancelled", "rejected", "completed"], default: "pending" }) status!: AppointmentStatus;
  @CreateDateColumn() createdAt!: Date;
  @UpdateDateColumn() updatedAt!: Date;
}
