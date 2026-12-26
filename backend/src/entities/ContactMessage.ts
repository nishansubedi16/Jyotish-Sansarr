import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

export type ContactSubject = "general" | "consultation" | "kundali" | "books" | "premium" | "feedback";

/** Table: contact_messages. Messages sent from the Contact us page. */
@Entity("contact_messages")
export class ContactMessage {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 100 })
  name!: string;

  @Column({ type: "varchar", length: 150 })
  email!: string;

  @Column({ type: "varchar", length: 30 })
  subject!: ContactSubject;

  @Column({ type: "text" })
  message!: string;

  @CreateDateColumn()
  createdAt!: Date;
}
