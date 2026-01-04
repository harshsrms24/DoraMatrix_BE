// response.ts

interface SuccessResponse {
  statusCode: number;
  body: string;
}

interface ErrorResponse {
  statusCode: number;
  body: string;
}

export const success = (data: unknown = {}, statusCode: number = 200): SuccessResponse => ({
  statusCode,
  body: JSON.stringify({ success: true, data })
});

export const error = (message: string = "Internal Server Error", statusCode: number = 500): ErrorResponse => ({
  statusCode,
  body: JSON.stringify({ success: false, message })
});
