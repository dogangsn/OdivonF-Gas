import { TestBed } from '@angular/core/testing';
import { DialogHost, DialogService } from './dialog';

describe('DialogService', () => {
  it('resolves confirm with the user choice and closes on Escape', async () => {
    const fixture = TestBed.createComponent(DialogHost);
    const dialogs = TestBed.inject(DialogService);
    const first = dialogs.confirm({ title: 'Arşivlensin mi?' });
    fixture.detectChanges();
    const panel = fixture.nativeElement.querySelector('[role="alertdialog"]') as HTMLElement;
    expect(panel.textContent).toContain('Arşivlensin mi?');
    expect(document.body.style.overflow).toBe('hidden');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await expect(first).resolves.toBe(false);
    fixture.detectChanges();
    expect(document.body.style.overflow).toBe('');
    const second = dialogs.confirm({ title: 'Tamam mı?', confirmText: 'Evet' });
    fixture.detectChanges();
    (fixture.nativeElement.querySelector('[data-autofocus]') as HTMLButtonElement).click();
    await expect(second).resolves.toBe(true);
  });
});
