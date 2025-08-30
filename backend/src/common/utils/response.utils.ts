import { StandardResponse } from '../types/response.types';

export function createStandardResponse<T>(
  data: T,
  path: string,
  metadata?: any
): StandardResponse<T> {
  return {
    success: true,
    data,
    timestamp: new Date().toISOString(),
    path,
    metadata,
  };
}

export function createErrorResponse(
  error: string,
  path: string,
  metadata?: any
): StandardResponse {
  return {
    success: false,
    error,
    timestamp: new Date().toISOString(),
    path,
    metadata,
  };
}
