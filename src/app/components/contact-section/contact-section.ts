import { ChangeDetectionStrategy, Component } from '@angular/core';
import { profile } from '../../core/data/resume.data';

@Component({
  selector: 'app-contact-section',
  templateUrl: './contact-section.html',
  styleUrl: './contact-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactSection {
  readonly profile = profile;
}
