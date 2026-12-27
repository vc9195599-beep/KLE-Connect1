/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Centralised logging utility for KLE Connect.
 * Provides structured log levels: info, warn, error, and audit logging.
 */

class Logger {
  private formatMessage(level: string, message: string, meta?: any): string {
    const timestamp = new Date().toISOString();
    return `[KLE-CONNECT] [${timestamp}] [${level.toUpperCase()}] ${message} ${meta ? JSON.stringify(meta) : ''}`;
  }

  info(message: string, meta?: any): void {
    console.log(this.formatMessage('info', message, meta));
  }

  warn(message: string, meta?: any): void {
    console.warn(this.formatMessage('warn', message, meta));
  }

  error(message: string, error?: any): void {
    console.error(this.formatMessage('error', message), error);
  }

  audit(action: string, actor: string, target: string): void {
    console.info(`[KLE-AUDIT] [${new Date().toISOString()}] Actor: ${actor} | Action: ${action} | Target: ${target}`);
  }
}

export const logger = new Logger();
