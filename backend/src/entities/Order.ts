import {
  Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn,
  type Relation,
} from "typeorm";
import { OrderItem } from "./OrderItem.js";
import { User } from "./User.js";

export type OrderStatus = "placed" | "paid" | "shipped" | "delivered";

/** Table: orders */
@Entity("orders")
export class Order {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "int" })
  userId!: number;

  @ManyToOne(() => User, { onDelete: "CASCADE" })
  @JoinColumn({ name: "userId" })
  user!: Relation<User>;

  @OneToMany(() => OrderItem, (item) => item.order, { cascade: ["insert"] })
  items!: Relation<OrderItem>[];

  @Column({ type: "int" })
  total!: number;

  @Column({ type: "enum", enum: ["placed", "paid", "shipped", "delivered"], default: "placed" })
  status!: OrderStatus;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
