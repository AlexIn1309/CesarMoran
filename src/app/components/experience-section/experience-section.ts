import { ChangeDetectionStrategy, Component } from '@angular/core';
import { experiences } from '../../core/data/resume.data';
import { ExperienceCard } from '../experience-card/experience-card';

@Component({
  selector: 'app-experience-section',
  imports: [ExperienceCard],
  templateUrl: './experience-section.html',
  styleUrl: './experience-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceSection {
  readonly experiences = experiences;
}
