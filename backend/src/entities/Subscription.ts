import {
  Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn, type Relation,
} from "typeorm";
import { User } from "./User.js";

export type SubscriptionPlan = "monthly" | "yearly";
/** cancelled = stays valid until endsAt, expired = replaced by a newer plan */
export type SubscriptionStatus = "active" | "cancelled" | "expired";

/** Table: subscriptions. Premium membership. The newest one that has not ended is the current one. */
@Entity("subscriptions")
export class Subscription {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "int" })
  userId!: number;

  @ManyToOne(() => User, { onDelete: "CASCADE" })
  @JoinColumn({ name: "userId" })
  user!: Relation<User>;

  @Column({ type: "enum", enum: ["monthly", "yearly"] })
  plan!: SubscriptionPlan;

  /** NPR paid */
  @Column({ type: "int" })
  price!: number;

  @Column({ type: "enum", enum: ["active", "cancelled", "expired"], default: "active" })
  status!: SubscriptionStatus;

  @CreateDateColumn()
  startedAt!: Date;

  @Column({ type: "datetime" })
  endsAt!: Date;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
