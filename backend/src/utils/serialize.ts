import type { Appointment, Book, Kundali, Order, Subscription } from "../entities/index.js";

export const serializeBook = (b: Book) => ({
  _id: String(b.id),
  title: { en: b.titleEn, ne: b.titleNe },
  description: { en: b.descriptionEn, ne: b.descriptionNe },
  author: b.author,
  price: b.price,
  image: b.image,
  stock: b.stock,
  createdAt: b.createdAt,
  updatedAt: b.updatedAt,
});

export const serializeAppointment = (a: Appointment) => ({
  _id: String(a.id),
  userId: a.userId,
  astrologerId: a.astrologerId,
  astrologerName: a.astrologer?.name ?? null,
  type: a.type,
  date: a.date,
  slot: a.slot,
  note: a.note,
  status: a.status,
  createdAt: a.createdAt,
});

export const serializeKundali = (k: Kundali) => ({
  _id: String(k.id),
  name: k.name,
  gender: k.gender,
  dob: k.dob,
  tob: k.tob,
  place: k.place,
  result: k.result,
  createdAt: k.createdAt,
});

export const serializeOrder = (o: Order) => ({
  _id: String(o.id),
  items: o.items.map((i) => ({
    book: i.bookId === null ? null : String(i.bookId),
    title: { en: i.titleEn, ne: i.titleNe },
    price: i.price,
    qty: i.qty,
  })),
  total: o.total,
  status: o.status,
  createdAt: o.createdAt,
  updatedAt: o.updatedAt,
});

export const serializeSubscription = (s: Subscription) => ({
  plan: s.plan,
  status: s.status,
  startedAt: s.startedAt,
  endsAt: s.endsAt,
});
