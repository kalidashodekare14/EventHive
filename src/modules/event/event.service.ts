import { pool } from "../../config/db";
import { AppError } from "../../utils/AppError";

const eventCreateFromDB = async (payload: any) => {
  const { title, description, category, date, location, total_seats, price } =
    payload;

  const organizer_id = 5;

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

export const eventService = {
  eventCreateFromDB,
};
