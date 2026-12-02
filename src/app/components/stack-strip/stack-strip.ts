import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-stack-strip',
  templateUrl: './stack-strip.html',
  styleUrl: './stack-strip.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StackStrip {}
