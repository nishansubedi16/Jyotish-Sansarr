import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

export type Role = "user" | "admin" | "astrologer";
export type AstrologerApplicationStatus = "pending" | "approved" | "rejected";

/** Table: users. Astrologer applications are stored in this same users table. */
@Entity("users")
export class User {
  @PrimaryGeneratedColumn() id!: number;
  @Column({ type: "varchar", length: 100 }) name!: string;
  @Column({ type: "varchar", length: 255, unique: true }) email!: string;
  @Column({ type: "varchar", length: 255 }) password!: string;
  @Column({ type: "enum", enum: ["user", "admin", "astrologer"], default: "user" }) role!: Role;
  @Column({ type: "enum", enum: ["pending", "approved", "rejected"], nullable: true, default: null }) astrologerStatus!: AstrologerApplicationStatus | null;
  @Column({ type: "boolean", default: false }) isVerified!: boolean;
  @Column({ type: "varchar", length: 30, nullable: true }) mobileNumber!: string | null;
  @Column({ type: "longtext", nullable: true }) profilePhoto!: string | null;
  @Column({ type: "longtext", nullable: true }) governmentIdDocument!: string | null;
  @Column({ type: "longtext", nullable: true }) qualificationDocument!: string | null;
  @Column({ type: "longtext", nullable: true }) experienceDocument!: string | null;
  @Column({ type: "int", nullable: true }) yearsExperience!: number | null;
  @Column({ type: "text", nullable: true }) expertise!: string | null;
  @Column({ type: "text", nullable: true }) languages!: string | null;
  @Column({ type: "text", nullable: true }) biography!: string | null;
  @Column({ type: "decimal", precision: 10, scale: 2, nullable: true }) consultationFee!: number | null;
  @Column({ type: "text", nullable: true }) availability!: string | null;
  @Column({ type: "text", nullable: true }) references!: string | null;
  @Column({ type: "text", nullable: true }) rejectionReason!: string | null;
  @CreateDateColumn() createdAt!: Date;
  @UpdateDateColumn() updatedAt!: Date;
}
