import { pool } from "../../config/db";
import { AppError } from "../../utils/AppError";
import type { IEvent } from "./event.interface";

const eventCreateFromDB = async (payload: IEvent, organizer_id: number) => {
  const { title, description, category, date, location, total_seats, price } =
    payload;

  if (
    !title ||
    !description ||
    !category ||
    !date ||
    !location ||
    !total_seats ||
    !price
  ) {
    throw new AppError(
      "Title, Description, Category, Date, Location, Total Seats, Price is required",
      400,
    );
  }

  const result = await pool.query(
    `
    INSERT INTO events(organizer_id, title, description, category, date, location, total_seats, available_seats, price)
    VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *
    `,
    [
      organizer_id,
      title,
      description,
      category,
      date,
      location,
      total_seats,
      total_seats,
      price,
    ],
  );

  return result;
};

const allEventFromDB = async (search: string) => {
  const searchTerm = search?.trim() ? `%${search}%` : null;

  const events = await pool.query(
    `
    SELECT * FROM events 
    WHERE $1::text IS NULL 
    OR title ILIKE $1 
    OR description ILIKE $1
    ORDER BY created_at DESC
    `,
    [searchTerm],
  );

  return events;
};

const singelEventFromDB = async (id: number) => {
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid ID", 400);
  }

  const result = await pool.query(
    `
    SELECT e.*,
    json_build_object(
    'id', u.id,
    'name', u.name,
    'email', u.email 
    ) AS organizer
    FROM events e
    JOIN users u ON e.organizer_id = u.id
    WHERE e.id= $1;
    `,
    [id],
  );

  if (result.rowCount === 0) {
    throw new AppError("Event not found", 404);
  }

  return result;
};

const eventUpdateFromDB = async (
  organizerId: number,
  eventId: number,
  payload: IEvent,
) => {
  const { title, description, category, date, location, total_seats, price } =
    payload;

  if (!Number.isInteger(eventId) || eventId <= 0) {
    throw new AppError("Invalid ID", 400);
  }

  console.log("checking eventid", eventId);

  const atLeastOneFiled = [
    title,
    description,
    category,
    date,
    location,
    total_seats,
    price,
  ].some((filed) => filed !== undefined);

  if (!atLeastOneFiled) {
    throw new AppError(
      "Title, Description, Category, Date, Location, Total Seats, Price is at least one required",
      400,
    );
  }

  const event = await pool.query(
    `
      SELECT * FROM events WHERE id=$1
      `,
    [eventId],
  );

  if (event.rowCount === 0) {
    throw new AppError("Event not found", 404);
  }

  if (event.rows[0].organizer_id !== organizerId) {
    throw new AppError("You are not the owner for this event", 403);
  }

  const booking = await pool.query(
    `
    SELECT * FROM bookings WHERE event_id=$1 AND status=$2
    `,
    [eventId, "confirmed"],
  );

  const sold = booking.rows
    .map((b) => b.tickets_booked)
    .reduce((sum, totalBooked) => (sum += totalBooked));
  console.log(sold);

  if (total_seats <= sold) {
    throw new AppError("Total seats below tickets sold", 400);
  }

  const available_seats = total_seats && total_seats - sold;

  const result = await pool.query(
    `
    UPDATE events
    SET
    title = COALESCE($1, title),
    description = COALESCE($2, description),
    category = COALESCE($3, category),
    date = COALESCE($4, date),
    location = COALESCE($5, location),
    total_seats = COALESCE($6, total_seats),
    available_seats = COALESCE($7, available_seats),
    price = COALESCE($8, price),
    updated_at = NOW()
    WHERE id=$9 RETURNING *
    `,
    [
      title,
      description,
      category,
      date,
      location,
      total_seats,
      available_seats,
      price,
      eventId,
    ],
  );

  return result;
};

const eventDeleteFromDB = async (userId: number, eventId: number) => {
  const event = await pool.query(
    `
    SELECT * FROM events WHERE id=$1
    `,
    [eventId],
  );

  if (event.rowCount === 0) {
    throw new AppError("Event not found", 404);
  }

  if (event.rows[0].organizer_id !== userId) {
    throw new AppError("You are not owner for this event", 403);
  }

  const booking = await pool.query(
    `
    SELECT * FROM bookings WHERE event_id=$1 AND status = 'confirmed' LIMIT 1
    `,
    [event.rows[0].id],
  );

  if (booking.rows.length > 0) {
    throw new AppError("Event has confirmed booking", 400);
  }

  const result = await pool.query(
    `
    DELETE FROM events WHERE id=$1
    `,
    [eventId],
  );

  return result;
};

export const eventService = {
  eventCreateFromDB,
  allEventFromDB,
  singelEventFromDB,
  eventUpdateFromDB,
  eventDeleteFromDB,
};
