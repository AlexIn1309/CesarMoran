import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeroArt } from '../hero-art/hero-art';

@Component({
  selector: 'app-hero',
  imports: [HeroArt],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {}
