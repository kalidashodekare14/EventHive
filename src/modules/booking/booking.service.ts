import { pool } from "../../config/db";
import { AppError } from "../../utils/AppError";
import type { IBooking } from "./booking.interface";

const bookingEventFromDB = async (userId: number, payload: IBooking) => {
  const { event_id, tickets_booked } = payload;

  if (!event_id || !tickets_booked) {
    throw new AppError("Event Id and Tickets booked is required", 400);
  }

  const event = await pool.query(
    `
        SELECT * FROM events WHERE id=$1
        `,
    [event_id],
  );

  if (event.rowCount === 0) {
    throw new AppError("Event not found", 404);
  }

  if (event.rows[0].organizer_id === userId) {
    throw new AppError("Organizers cannot book their own events", 403);
  }

  if (new Date() > event.rows[0].date) {
    throw new AppError("The Event date has expired", 400);
  }

  if (event.rows[0].available_seats < tickets_booked) {
    throw new AppError("Insufficient seats", 400);
  }

  await pool.query(
    `
    UPDATE events
    SET
    available_seats = $1,
    updated_at = NOW()
    WHERE id = $2
    `,
    [event.rows[0].available_seats - tickets_booked, event_id],
  );

  const result = await pool.query(
    `
    INSERT INTO bookings(event_id, attendee_id, tickets_booked, total_price)
    VALUES($1, $2, $3, $4) RETURNING *
    `,
    [event_id, userId, tickets_booked, event.rows[0].price * tickets_booked],
  );

  return result;
};

const bookingEventDataGetFromDB = async (userId: number) => {
  const result = await pool.query(
    `
    SELECT b.id, b.tickets_booked, b.total_price, b.status, b.created_at ,
    json_build_object(
    'id', e.id,
    'title', e.title,
    'date', e.date, 
    'location', e.location
    ) AS event
    FROM bookings b 
    JOIN events e ON b.event_id = e.id
    WHERE b.attendee_id= $1
    ORDER BY b.updated_at DESC;
    `,
    [userId],
  );

  return result;
};

const bookingEventCancelFromDB = async (userId: number, bookingId: number) => {
  if (!Number.isInteger(bookingId) || bookingId <= 0) {
    throw new AppError("Invalid ID", 400);
  }

  const booking = await pool.query(
    `
    SELECT * FROM bookings WHERE id=$1 
    `,
    [bookingId],
  );

  if (booking.rowCount === 0) {
    throw new AppError("Booking not found", 404);
  }

  const event = await pool.query(
    `
    SELECT * FROM events WHERE id=$1
    `,
    [booking.rows[0].event_id],
  );

  if (booking.rows[0].attendee_id !== userId) {
    throw new AppError("Booking belongs to another user", 403);
  }

  if (booking.rows[0].status === "cancelled") {
    throw new AppError("The booking already cancelled", 409);
  }

  if (new Date() >= event.rows[0].date) {
    throw new AppError("Event already passed", 400);
  }

  await pool.query(
    `
    UPDATE events
    SET
    available_seats=$1,
    updated_at = NOW()
    WHERE id=$2
    `,
    [
      event.rows[0].available_seats + booking.rows[0].tickets_booked,
      event.rows[0].id,
    ],
  );

  const result = await pool.query(
    `
    UPDATE bookings
    SET
    status =$1,
    updated_at = NOW()
    WHERE id=$2 RETURNING *
    `,
    ["cancelled", bookingId],
  );

  return result;
};

export const bookingService = {
  bookingEventFromDB,
  bookingEventDataGetFromDB,
  bookingEventCancelFromDB,
};
