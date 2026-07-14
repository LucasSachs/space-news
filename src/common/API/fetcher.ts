import 'server-only';

import { ApiError, ApiResponse } from '@/types/API';

export abstract class API {
  static async fetch<T>(options: {
    // biome-ignore format: Bad formatting
    endpoint: string;
    method: string;
  }): Promise<ApiResponse<T> | ApiError> {
    try {
      const response = await fetch(`${process.env.API_URL}${options.endpoint}`, {
        method: options.method,
      });

      if (!response.ok) {
        const result: ApiError = {
          statusCode: response.status,
          success: false,
          data: {
            message: 'API Error',
          }, //  NOTE: In some cases, the API has a response pattern, then we can use it here to show the error message for example.
        };

        return result;
      }

      const result: ApiResponse<T> = {
        statusCode: response.status,
        success: true,
        data: await response.json(), //  NOTE: This will give an error if API doesnt return a JSON!!!
      };

      return result;
    } catch (error) {
      throw new Error('Fetch error, check if API is available');
    }
  }
}
