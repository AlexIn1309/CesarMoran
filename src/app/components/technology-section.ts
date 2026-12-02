import { Component, signal } from '@angular/core';
import { technologies } from '../resume.data';
@Component({
  selector: 'app-technology-section',
  template: `
  <section id="tecnologias" class="section">
    <div class="section-heading"><div><span class="eyebrow">02 / INVENTARIO</span><h2>Mi arsenal tecnológico<span>.</span></h2></div><span class="section-note">SELECCIONA UNA HERRAMIENTA ↙</span></div>
    <div class="technology-grid">@for (tech of technologies; track tech.name) {
      <button class="technology-card" [style.--accent]="tech.color" [class.selected]="selected() === tech.name" (click)="selected.set(selected() === tech.name ? '' : tech.name)" [attr.aria-expanded]="selected() === tech.name" aria-controls="technology-detail">
        <svg class="tech-icon" viewBox="0 0 72 64" role="img" [attr.aria-label]="tech.name"><path d="M8 3h48l9 10v40L54 61H8L2 53V10Z" fill="currentColor" opacity=".12"/><text x="34" y="40" text-anchor="middle" fill="currentColor" font-family="monospace" font-weight="bold" [attr.font-size]="tech.icon.length > 3 ? 20 : 27">{{ tech.icon }}</text></svg>
        <strong>{{ tech.name }}</strong><small>{{ tech.category }}</small><span class="tech-plus">+</span>
      </button>
    }</div>
    <div id="technology-detail">@for (tech of technologies; track tech.name) { @if (selected() === tech.name) { <div class="technology-detail" [style.--accent]="tech.color"><strong>{{ tech.name }} / </strong>{{ tech.detail }}</div> } }</div>
  </section>`,
})
export class TechnologySection { technologies = technologies; selected = signal(''); }
