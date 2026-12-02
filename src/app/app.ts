import { Component, signal } from '@angular/core';
import { ExperienceCard } from './components/experience-card';
import { TechnologySection } from './components/technology-section';
import { EducationSection } from './components/education-section';
import { ContactSection } from './components/contact-section';
import { experiences, profile } from './resume.data';
@Component({ selector: 'app-root', imports: [ExperienceCard, TechnologySection, EducationSection, ContactSection], templateUrl: './app.html', styleUrl: './app.scss' })
export class App { experiences = experiences; profile = profile; menuOpen = signal(false); }
