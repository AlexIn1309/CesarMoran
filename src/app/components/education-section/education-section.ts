import { ChangeDetectionStrategy, Component } from '@angular/core';
import { education, softSkills } from '../../core/data/resume.data';

@Component({
  selector: 'app-education-section',
  templateUrl: './education-section.html',
  styleUrl: './education-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EducationSection {
  readonly education = education;
  readonly skills = softSkills;
}
