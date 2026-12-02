import { Component, input, signal } from '@angular/core';
import { Experience } from '../resume.data';
@Component({
  selector: 'app-experience-card',
  template: `
  <article class="experience-card" [style.--accent]="experience().color" [class.is-open]="open()">
    <button class="experience-cover" (click)="open.set(!open())" [attr.aria-expanded]="open()" [attr.aria-controls]="'job-' + index()">
      <span class="card-top"><span>MISIÓN 0{{ index() + 1 }}</span><span>{{ experience().period }}</span></span>
      <span class="job-icon" aria-hidden="true">{{ experience().icon }}</span>
      <span class="company">{{ experience().company }}</span>
      <span class="role">{{ experience().role }}</span>
      <span class="card-bottom"><span>{{ open() ? 'CERRAR MISIÓN' : 'EXPLORAR MISIÓN' }}</span><span>{{ open() ? '−' : '↗' }}</span></span>
    </button>
    @if (open()) {
      <div class="job-detail" [id]="'job-' + index()">
        <p>{{ experience().summary }}</p><h4>EL RETO Y LA SOLUCIÓN</h4><p class="muted">{{ experience().problem }}</p>
        <h4>HERRAMIENTAS</h4><div class="tags">@for (tool of experience().tools; track tool) { <span>{{ tool }}</span> } @empty { <span>Por completar</span> }</div>
        <div class="project-images">@for (src of experience().images; track $index) { @if (src) { <img [src]="src" [alt]="'Proyecto ' + ($index + 1) + ' en ' + experience().company" loading="lazy"> } @else { <div class="image-placeholder"><span>＋</span><small>IMAGEN 0{{ $index + 1 }}</small></div> } }</div>
      </div>
    }
  </article>`,
})
export class ExperienceCard { experience = input.required<Experience>(); index = input(0); open = signal(false); }
