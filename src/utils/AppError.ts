export class AppError extends Error {
  public readonly statusCode: number;

  constructor(msg = "Something went wrong", statusCode = 400) {
    super(msg);
    this.statusCode = statusCode;
  }
}
