import { Component, ChangeDetectionStrategy, input } from '@angular/core';

export interface Stat {
  label: string;
  value: string | number;
  icon?: string;
}

@Component({
  selector: 'lib-stats-card',
  standalone: true,
  imports: [],
  templateUrl: './stats-card.component.html',
  styleUrl: './stats-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatsCardComponent {
  stat = input.required<Stat>();
}
