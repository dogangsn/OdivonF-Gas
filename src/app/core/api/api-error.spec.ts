import { HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { apiErrorDetails } from './api-error';

describe('apiErrorDetails', () => {
  it('reads the standard MainAPI error envelope and request id', () => {
    const error = new HttpErrorResponse({
      status: 409,
      error: {
        success: false,
        error: { code: 'COMPLIANCE_RECORD_CONFLICT', message: 'Kayıt güncellendi.' },
        meta: { requestId: 'req-42' },
      },
      headers: new HttpHeaders(),
    });
    expect(apiErrorDetails(error, 'fallback')).toEqual({
      code: 'COMPLIANCE_RECORD_CONFLICT',
      message: 'Kayıt güncellendi.',
      requestId: 'req-42',
    });
  });
});

describe('validation messages', () => {
  const validation = (message: string) =>
    new HttpErrorResponse({
      status: 400,
      error: { success: false, error: { code: 'VALIDATION_ERROR', message } },
      headers: new HttpHeaders(),
    });
  afterEach(() => localStorage.removeItem('odivon:preferred_lang'));

  it('turns class-validator text into a readable Turkish sentence', () => {
    localStorage.setItem('odivon:preferred_lang', 'tr');
    const details = apiErrorDetails(
      validation('contactPhone must be longer than or equal to 5 characters'),
      'fallback',
    );
    expect(details.message).toBe('Sorumlu telefon en az 5 karakter olmalı.');
  });

  it('uses the selected language and handles several joined messages', () => {
    localStorage.setItem('odivon:preferred_lang', 'en');
    const details = apiErrorDetails(
      validation('contactEmail must be an email, legalName should not be empty'),
      'fallback',
    );
    expect(details.message).toBe(
      'Contact email must be a valid email address. Legal name cannot be empty.',
    );
  });

  it('keeps messages it does not recognise', () => {
    expect(apiErrorDetails(validation('Kişi bulunamadı'), 'fallback').message).toBe(
      'Kişi bulunamadı',
    );
  });
});
