export class ApiError extends Error {
  status: number;
  messages: string[];

  constructor(status: number, messages: string[]) {
    super(messages[0] || 'An unexpected error ocurrs ... Try it later.');
    this.name = 'ApiError';
    this.status = status;
    this.messages = messages;
  }
}

const asMessages = (message: unknown): string[] => {
  if (Array.isArray(message)) {
    return message.map(String).filter(Boolean);
  }
  if (typeof message === 'string' && message.length > 0) {
    return [message];
  }
  return [];
};

export const getApiErrorMessages = (error: unknown): string[] => {
  if (error instanceof ApiError) {
    return error.messages;
  }

  if (error instanceof Error && error.message) {
    return [error.message];
  }

  return ['An unexpected error ocurrs ... Try it later.'];
};

export const messagesFromResponseBody = (body: unknown): string[] => {
  if (!body || typeof body !== 'object') {
    return [];
  }

  return asMessages((body as { message?: unknown }).message);
};
