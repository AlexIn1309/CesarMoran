import { Component } from '@angular/core';
import { education, softSkills } from '../resume.data';
@Component({
 selector: 'app-education-section',
 template: `
 <section id="formacion" class="section"><div class="section-heading"><div><span class="eyebrow">03 / PUNTOS DE GUARDADO</span><h2>Siempre subiendo de nivel<span>.</span></h2></div></div>
 <div class="education-grid">@for (item of education; track item.title) { <details class="education-card"><summary><span class="education-icon" aria-hidden="true">{{ item.icon }}</span><span><small>{{ item.label }}</small><strong>{{ item.title }}</strong><span class="muted">{{ item.subtitle }}</span></span><span class="expand">+</span></summary><p>{{ item.detail }}</p></details> }</div></section>
 <section id="habilidades" class="section skills-section"><div><span class="eyebrow">04 / HABILIDADES DE EQUIPO</span><h2>El poder de colaborar<span>.</span></h2><p class="muted">El buen código también se construye en equipo.</p></div><div><div class="skill-list">@for (skill of skills; track skill) { <span><b>✧</b> {{ skill }}</span> }</div><p class="method"><span>↻</span> Metodologías ágiles · Scrum</p></div></section>`,
})
export class EducationSection { education = education; skills = softSkills; }
