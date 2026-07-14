import { ApiError, ApiResponse } from '@/types/API';

export function isApiError<T>(apiResponse: ApiResponse<T> | ApiError): apiResponse is ApiError {
  const isError = !apiResponse.success;

  return isError;
}
