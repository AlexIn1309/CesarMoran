import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { technologies } from '../../core/data/resume.data';

@Component({
  selector: 'app-technology-section',
  templateUrl: './technology-section.html',
  styleUrl: './technology-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TechnologySection {
  readonly technologies = technologies;
  readonly selected = signal<string>('');

  toggle(name: string): void {
    this.selected.update((current) => (current === name ? '' : name));
  }
}
