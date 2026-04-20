class APIError extends Error {
  data: any;
  success: false;

  constructor(message: string, data: any = null) {
    super(message);

    this.data = data;
    this.success = false;

    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = APIError;
