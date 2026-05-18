import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PocComponent, PocItem } from 'szmc-shared-ui';

@Component({
  selector: 'app-poc-demo',
  standalone: true,
  imports: [PocComponent, RouterLink],
  templateUrl: './poc-demo.component.html',
  styleUrl: './poc-demo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PocDemoComponent {
  protected selectedItem = signal<PocItem | null>(null);

  protected demoItems: PocItem[] = [
    {
      id: '1',
      title: 'Feature One',
      description: 'First demo feature to showcase the POC component',
    },
    {
      id: '2',
      title: 'Feature Two',
      description: 'Second demo feature with more capabilities',
    },
    {
      id: '3',
      title: 'Feature Three',
      description: 'Third demo feature demonstrating reusability',
    },
  ];

  protected onItemSelected(item: PocItem): void {
    this.selectedItem.set(item);
  }
}
