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
  const events = await pool.query(
    `
    SELECT * FROM events WHERE title ILIKE $1 OR description ILIKE $1
    `,
    [`%${search}%`],
  );

  return events;
};

const singelEventFromDB = async (id: string) => {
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

const eventUpdateFromDB = async (id: string, payload: IEvent) => {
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

  const sold = await pool.query(
    `
    SELECT * FROM bookings WHERE id=$1 AND status=$2
    `,
    [id, "confirmed"],
  );
};

const eventDelectFromDB = async (id: string) => {
  const event = await pool.query(
    `
    SELECT * FROM events WHERE id=$1
    `,
    [id],
  );

  if (event.rowCount === 0) {
    throw new AppError("Event not found", 404);
  }

  if (event.rows[0].status === "confirmed") {
    throw new AppError("Event has confirmed booking", 400);
  }

  const result = await pool.query(
    `
    DELETE FROM events WHERE id=$1
    `,
    [id],
  );

  return result;
};

export const eventService = {
  eventCreateFromDB,
  allEventFromDB,
  singelEventFromDB,
  eventDelectFromDB,
};
