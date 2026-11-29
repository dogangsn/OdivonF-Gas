import { HttpErrorResponse } from '@angular/common/http';
import { currentMessageLang, localizeValidationMessage } from './validation-messages';

interface ErrorEnvelope {
  readonly error?: { readonly code?: string; readonly message?: string };
  readonly code?: string;
  readonly message?: string;
  readonly meta?: { readonly requestId?: string };
  readonly requestId?: string;
}

export function apiErrorDetails(error: HttpErrorResponse, fallback: string) {
  const body = parseBody(error.error);
  const code = body?.error?.code ?? body?.code ?? 'REQUEST_FAILED';
  const raw = body?.error?.message ?? body?.message;
  const message =
    typeof raw === 'string' && raw.trim()
      ? code === 'VALIDATION_ERROR'
        ? localizeValidationMessage(raw, currentMessageLang())
        : raw
      : fallback;
  return {
    code,
    message,
    requestId: body?.meta?.requestId ?? body?.requestId ?? error.headers.get('x-request-id'),
  };
}

function parseBody(body: unknown): ErrorEnvelope | null {
  if (typeof body === 'string') {
    try {
      return JSON.parse(body) as ErrorEnvelope;
    } catch {
      return null;
    }
  }
  return body && typeof body === 'object' ? (body as ErrorEnvelope) : null;
}

/** Readable message for any thrown value: API envelope, Error, or fallback. */
export function readableError(error: unknown, fallback: string): string {
  if (error instanceof HttpErrorResponse) return apiErrorDetails(error, fallback).message;
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}
