import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('Currículum', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  it('muestra las tres experiencias y los datos de contacto reales', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelectorAll('app-experience-card').length).toBe(3);
    expect(page.textContent).toContain('César Moran');
    expect(page.querySelector('a[href="mailto:moran.graciano.cesar@gmail.com"]')).not.toBeNull();
    expect(page.querySelector('a[href="tel:+52 56 5912 2914"]')).not.toBeNull();
    expect(page.querySelector('a[href="https://github.com/AlexIn1309"]')).not.toBeNull();
    expect(page.textContent).not.toContain('Correo por agregar');
  });

  it('abre y cierra una experiencia para revelar sus proyectos', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const cover = page.querySelector<HTMLButtonElement>('.experience-cover')!;
    expect(cover.getAttribute('aria-expanded')).toBe('false');
    cover.click();
    await fixture.whenStable();
    expect(cover.getAttribute('aria-expanded')).toBe('true');
    expect(page.querySelectorAll('#job-0 .image-placeholder').length).toBe(2);
    cover.click();
    await fixture.whenStable();
    expect(page.querySelector('#job-0')).toBeNull();
  });

  it('revela la experiencia de AWS y Serverless al seleccionar TypeScript', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const card = Array.from(page.querySelectorAll<HTMLButtonElement>('.technology-card')).find(
      (el) => el.textContent.includes('TypeScript'),
    )!;
    card.click();
    await fixture.whenStable();
    expect(page.querySelector('#technology-detail')?.textContent).toContain(
      'AWS y Serverless Framework',
    );
  });
});
