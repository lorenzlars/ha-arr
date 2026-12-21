import * as Constants from '../config/constants';

let BANNER_SHOWN = false;

export enum LogLevel {
  ERROR = 0,
  WARN = 1,
  INFO = 2,
  DEBUG = 3,
}

const currentLogLevel = Constants.LOGGING.CURRENT_LOG_LEVEL;

interface LogLevelOverrideHost {
  haArrDebug?: unknown;
  haArrLogLevel?: unknown;
}

function effectiveLogLevel(): LogLevel {
  const host = globalThis as unknown as LogLevelOverrideHost;

  const explicit = host.haArrLogLevel;
  if (
    typeof explicit === 'number' &&
    Number.isInteger(explicit) &&
    explicit >= LogLevel.ERROR &&
    explicit <= LogLevel.DEBUG
  ) {
    return explicit;
  }

  if (host.haArrDebug === true) return LogLevel.DEBUG;

  return currentLogLevel;
}

const LOG_STYLES = {
  title: [
    'background: #424242',
    'color: white',
    'display: inline-block',
    'line-height: 20px',
    'text-align: center',
    'border-radius: 20px 0 0 20px',
    'font-size: 12px',
    'font-weight: bold',
    'padding: 4px 8px 4px 12px',
    'margin: 5px 0',
  ].join(';'),

  version: [
    'background: #aa5cc3',
    'color: white',
    'display: inline-block',
    'line-height: 20px',
    'text-align: center',
    'border-radius: 0 20px 20px 0',
    'font-size: 12px',
    'font-weight: bold',
    'padding: 4px 12px 4px 8px',
    'margin: 5px 0',
  ].join(';'),

  prefix: ['color: #aa5cc3', 'font-weight: bold'].join(';'),

  error: ['color: #f44336', 'font-weight: bold'].join(';'),

  warn: ['color: #ff9800', 'font-weight: bold'].join(';'),
};

export function printVersionBanner(version: string): void {
  if (BANNER_SHOWN) return;

  console.groupCollapsed(
    `%c${Constants.LOGGING.PREFIX}%cv${version} `,
    LOG_STYLES.title,
    LOG_STYLES.version,
  );
  console.log(
    `%c Description: %c ${Constants.CARD.DESCRIPTION} `,
    'font-weight: bold',
    'font-weight: normal',
  );
  console.log(
    `%c GitHub: %c ${Constants.CARD.DOCUMENTATION_URL} `,
    'font-weight: bold',
    'font-weight: normal',
  );
  console.groupEnd();

  BANNER_SHOWN = true;
}

export function error(messageOrError: unknown, context?: string, ...data: unknown[]): void {
  if (effectiveLogLevel() < LogLevel.ERROR) return;

  const contextInfo = context ? ` during ${context}` : '';

  if (messageOrError instanceof Error) {
    const [formattedMsg, style] = formatLogMessage(
      `Error${contextInfo}: ${messageOrError.message || 'Unknown error'}`,
      LOG_STYLES.error,
    );
    console.error(formattedMsg, style, ...data);
    if (messageOrError.stack) console.error(messageOrError.stack);
    return;
  }

  if (typeof messageOrError === 'string') {
    const [formattedMsg, style] = formatLogMessage(
      `${messageOrError}${contextInfo}`,
      LOG_STYLES.error,
    );
    console.error(formattedMsg, style, ...data);
    return;
  }

  const [formattedMsg, style] = formatLogMessage(`Error${contextInfo}:`, LOG_STYLES.error);
  console.error(formattedMsg, style, messageOrError, ...data);
}

export function warn(message: string, ...data: unknown[]): void {
  simpleLog(LogLevel.WARN, message, LOG_STYLES.warn, console.warn, ...data);
}

export function info(message: string, ...data: unknown[]): void {
  simpleLog(LogLevel.INFO, message, LOG_STYLES.prefix, console.log, ...data);
}

export function debug(message: string, ...data: unknown[]): void {
  simpleLog(LogLevel.DEBUG, message, LOG_STYLES.prefix, console.log, ...data);
}

function simpleLog(
  level: LogLevel,
  message: string,
  style: string,
  consoleMethod: (...args: unknown[]) => void,
  ...data: unknown[]
): void {
  if (effectiveLogLevel() < level) return;

  const [formattedMsg, styleArg] = formatLogMessage(message, style);
  consoleMethod(formattedMsg, styleArg, ...data);
}

function formatLogMessage(message: string, style: string): [string, string] {
  return [`%c[${Constants.LOGGING.PREFIX}] ${message}`, style];
}
