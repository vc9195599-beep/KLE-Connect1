/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { logger } from './logger';

export interface AppError {
  code: string;
  message: string;
  userMessage: string;
}

export function handleAppError(error: unknown, context: string): AppError {
  logger.error(`Error in ${context}`, error);

  if (error instanceof Error) {
    return {
      code: 'ERR_RUNTIME',
      message: error.message,
      userMessage: 'An unexpected error occurred while processing your request. Please try again.'
    };
  }

  return {
    code: 'ERR_UNKNOWN',
    message: String(error),
    userMessage: 'A system error occurred. Please contact the KLE platform administrator.'
  };
}
