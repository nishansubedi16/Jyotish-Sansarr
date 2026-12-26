import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, type Relation } from "typeorm";
import { Book } from "./Book.js";
import { Order } from "./Order.js";

/** Table: order_items. Title and price are copied from the book at the time of the order. */
@Entity("order_items")
export class OrderItem {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "int" })
  orderId!: number;

  @ManyToOne(() => Order, (order) => order.items, { onDelete: "CASCADE" })
  @JoinColumn({ name: "orderId" })
  order!: Relation<Order>;

  @Column({ type: "int", nullable: true })
  bookId!: number | null;

  @ManyToOne(() => Book, { nullable: true, onDelete: "SET NULL" })
  @JoinColumn({ name: "bookId" })
  book!: Relation<Book> | null;

  @Column({ type: "varchar", length: 255 })
  titleEn!: string;

  @Column({ type: "varchar", length: 255 })
  titleNe!: string;

  @Column({ type: "int" })
  price!: number;

  @Column({ type: "int" })
  qty!: number;
}
