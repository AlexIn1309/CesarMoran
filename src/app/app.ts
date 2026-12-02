import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ContactSection } from './components/contact-section/contact-section';
import { EducationSection } from './components/education-section/education-section';
import { ExperienceSection } from './components/experience-section/experience-section';
import { Footer } from './components/footer/footer';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { RepositoriesSection } from './components/repositories-section/repositories-section';
import { StackStrip } from './components/stack-strip/stack-strip';
import { TechnologySection } from './components/technology-section/technology-section';

@Component({
  selector: 'app-root',
  imports: [
    ContactSection,
    EducationSection,
    ExperienceSection,
    Footer,
    Header,
    Hero,
    RepositoriesSection,
    StackStrip,
    TechnologySection,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
