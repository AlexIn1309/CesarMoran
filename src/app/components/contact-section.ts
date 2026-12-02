import { Component } from '@angular/core';
import { profile } from '../resume.data';
@Component({selector: 'app-contact-section', template: `
<section id="contacto" class="contact-section"><span class="eyebrow">¿LISTO PARA LA SIGUIENTE MISIÓN?</span><h2>Construyamos algo<br><span>que valga la pena.</span></h2><p>Conversemos sobre backend, ideas y nuevos proyectos.</p><div class="contact-links">
@if (profile.email) { <a class="button primary" [href]="'mailto:' + profile.email">{{ profile.email }} ↗</a> } @else { <span class="contact-placeholder">✉ Correo por agregar</span> }
@if (profile.phone) { <a [href]="'tel:' + profile.phone">{{ profile.phone }}</a> } @else { <span class="contact-placeholder">⌕ Teléfono por agregar</span> }
@if (profile.linkedin) { <a [href]="profile.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a> } @else { <span class="contact-placeholder">in LinkedIn por agregar</span> }
</div></section>`})
export class ContactSection { profile = profile; }
