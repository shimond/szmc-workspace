import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';

export interface PocItem {
  id: string;
  title: string;
  description: string;
}

@Component({
  selector: 'lib-poc',
  standalone: true,
  imports: [],
  templateUrl: './poc.component.html',
  styleUrl: './poc.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PocComponent {
  items = input<PocItem[]>([]);
  itemSelected = output<PocItem>();

  protected onItemClick(item: PocItem): void {
    this.itemSelected.emit(item);
  }
}
