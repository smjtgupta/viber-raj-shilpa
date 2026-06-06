import fs from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "store.json");

type Booking = {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  serviceType: string;
  dateTime: string;
  duration: number;
  status: "pending" | "paid" | "awaiting-verification" | "confirmed" | "cancelled";
  paymentMethod?: string | null;
  paymentIntentId?: string | null;
  amount: number;
  notes?: string | null;
  createdAt: string;
  updatedAt: string;
};

type ContactSubmission = {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
  updatedAt: string;
};

type StoreData = {
  bookings: Booking[];
  contactSubmissions: ContactSubmission[];
};

function readStore(): StoreData {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      const initial: StoreData = { bookings: [], contactSubmissions: [] };
      fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2));
      return initial;
    }
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
  } catch {
    return { bookings: [], contactSubmissions: [] };
  }
}

function writeStore(data: StoreData) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

function uid(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export const store = {
  bookings: {
    create(data: {
      name: string;
      email: string;
      phone?: string | null;
      serviceType: string;
      dateTime: string;
      amount: number;
      status: string;
      paymentMethod?: string | null;
      notes?: string | null;
    }) {
      const db = readStore();
      const now = new Date().toISOString();
      const booking: Booking = {
        id: uid(),
        ...data,
        duration: 60,
        paymentIntentId: null,
        status: data.status as Booking["status"],
        createdAt: now,
        updatedAt: now,
      };
      db.bookings.push(booking);
      writeStore(db);
      return booking;
    },
    findMany(params?: { orderBy?: { createdAt?: "asc" | "desc" } }) {
      const db = readStore();
      let list = [...db.bookings];
      if (params?.orderBy?.createdAt === "desc") {
        list.reverse();
      }
      return list;
    },
    findUnique(id: string) {
      const db = readStore();
      return db.bookings.find((b) => b.id === id) || null;
    },
    update(id: string, data: Partial<Booking>) {
      const db = readStore();
      const idx = db.bookings.findIndex((b) => b.id === id);
      if (idx === -1) return null;
      db.bookings[idx] = { ...db.bookings[idx], ...data, updatedAt: new Date().toISOString() };
      writeStore(db);
      return db.bookings[idx];
    },
  },
  contactSubmissions: {
    create(data: {
      name: string;
      email: string;
      phone?: string | null;
      subject: string;
      message: string;
    }) {
      const db = readStore();
      const now = new Date().toISOString();
      const submission: ContactSubmission = {
        id: uid(),
        ...data,
        read: false,
        createdAt: now,
        updatedAt: now,
      };
      db.contactSubmissions.push(submission);
      writeStore(db);
      return submission;
    },
    findMany(params?: { orderBy?: { createdAt?: "asc" | "desc" }; take?: number }) {
      const db = readStore();
      let list = [...db.contactSubmissions];
      if (params?.orderBy?.createdAt === "desc") {
        list.reverse();
      }
      if (params?.take) {
        list = list.slice(0, params.take);
      }
      return list;
    },
  },
};
