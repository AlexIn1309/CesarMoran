import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import type { Experience } from '../../core/models/resume.models';

@Component({
  selector: 'app-experience-card',
  templateUrl: './experience-card.html',
  styleUrl: './experience-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceCard {
  readonly experience = input.required<Experience>();
  readonly index = input(0);
  readonly open = signal(false);

  toggle(): void {
    this.open.update((open) => !open);
  }
}
