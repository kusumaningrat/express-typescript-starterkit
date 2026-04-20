class APIResponse<T> {
  message: string;
  data: T | undefined;

  constructor({ message, data }: { message: string; data?: T }) {
    this.message = message;
    this.data = data;
  }
}

export default APIResponse;
