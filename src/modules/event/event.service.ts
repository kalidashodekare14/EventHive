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

export const eventService = {
  eventCreateFromDB,
  allEventFromDB,
};
