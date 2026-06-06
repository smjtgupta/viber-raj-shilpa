import { NextResponse } from "next/server";

const DEFAULT_AVAILABILITY = [
  { dayOfWeek: 0, startTime: "10:00", endTime: "14:00", maxBookings: 2, active: true },
  { dayOfWeek: 1, startTime: "09:00", endTime: "12:00", maxBookings: 2, active: true },
  { dayOfWeek: 1, startTime: "14:00", endTime: "17:00", maxBookings: 2, active: true },
  { dayOfWeek: 2, startTime: "09:00", endTime: "12:00", maxBookings: 2, active: true },
  { dayOfWeek: 2, startTime: "14:00", endTime: "17:00", maxBookings: 2, active: true },
  { dayOfWeek: 3, startTime: "09:00", endTime: "12:00", maxBookings: 2, active: true },
  { dayOfWeek: 3, startTime: "14:00", endTime: "17:00", maxBookings: 2, active: true },
  { dayOfWeek: 4, startTime: "09:00", endTime: "12:00", maxBookings: 2, active: true },
  { dayOfWeek: 4, startTime: "14:00", endTime: "17:00", maxBookings: 2, active: true },
  { dayOfWeek: 5, startTime: "09:00", endTime: "12:00", maxBookings: 2, active: true },
  { dayOfWeek: 5, startTime: "14:00", endTime: "17:00", maxBookings: 2, active: true },
  { dayOfWeek: 6, startTime: "10:00", endTime: "14:00", maxBookings: 2, active: true },
];

export async function GET() {
  return NextResponse.json(DEFAULT_AVAILABILITY);
}
