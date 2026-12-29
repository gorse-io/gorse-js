export class GorseException extends Error {
  code: number;
  requestId: string;
  constructor(code: number, message: string, requestId: string) {
    super(message);
    this.name = "GorseException";
    this.code = code;
    this.requestId = requestId;
  }
}
