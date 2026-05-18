import { Component, ChangeDetectionStrategy } from '@angular/core';
import { StatsCardComponent, Stat } from '../../stats-card/stats-card.component';

@Component({
  selector: 'lib-about',
  standalone: true,
  imports: [StatsCardComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent {
  protected stats: Stat[] = [
    { label: 'Components', value: '2', icon: '📦' },
    { label: 'Active Users', value: '500+', icon: '👥' },
    { label: 'Uptime', value: '99.9%', icon: '⚡' },
    { label: 'Support', value: '24/7', icon: '🎯' },
  ];
}
