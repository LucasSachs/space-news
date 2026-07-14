export interface ApiResponse<T> {
  statusCode: number;
  success: boolean;
  data: T;
}

export interface ApiError
  extends ApiResponse<{
    message: string;
  }> {}
