import { ChangeDetectionStrategy, Component } from '@angular/core';
import { profile } from '../../core/data/resume.data';

@Component({
  selector: 'app-repositories-section',
  templateUrl: './repositories-section.html',
  styleUrl: './repositories-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RepositoriesSection {
  readonly profile = profile;
}
