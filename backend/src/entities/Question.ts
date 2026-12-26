import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn, type Relation } from "typeorm";
import { User } from "./User.js";

export type QuestionStatus = "pending" | "claimed" | "answered";
@Entity("questions")
export class Question {
  @PrimaryGeneratedColumn() id!: number;
  @Column({ type: "int" }) userId!: number;
  @ManyToOne(() => User, { onDelete: "CASCADE" })
  @JoinColumn({ name: "userId" }) user!: Relation<User>;
  @Column({ type: "text" }) question!: string;
  @Column({ type: "int", nullable: true }) assignedAstrologerId!: number | null;
  @ManyToOne(() => User, { nullable: true, onDelete: "SET NULL" })
  @JoinColumn({ name: "assignedAstrologerId" }) assignedAstrologer!: Relation<User> | null;
  @Column({ type: "text", nullable: true }) answer!: string | null;
  @Column({ type: "enum", enum: ["pending", "claimed", "answered"], default: "pending" }) status!: QuestionStatus;
  @Column({ type: "datetime", nullable: true }) claimedAt!: Date | null;
  @Column({ type: "datetime", nullable: true }) lastTypingAt!: Date | null;
  @Column({ type: "datetime", nullable: true }) answeredAt!: Date | null;
  @CreateDateColumn() createdAt!: Date;
  @UpdateDateColumn() updatedAt!: Date;
}
