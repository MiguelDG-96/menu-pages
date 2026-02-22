import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuItem } from '../../models/menu-item.model';

@Component({
  selector: 'app-menu-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div (click)="onCardClick()" class="menu-card bg-white rounded-3xl overflow-hidden flex flex-col h-full shadow-sm active:scale-95 transition-transform cursor-pointer">
      <div class="relative h-32 w-full">
        <img [src]="item.image" [alt]="item.name" class="w-full h-full object-cover">
        @if (item.isPopular) {
          <div class="absolute top-2 right-2 bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
            ★
          </div>
        }
      </div>
      <div class="p-3 flex flex-col flex-grow">
        <h3 class="text-sm font-bold text-gray-800 line-clamp-1 mb-1">{{ item.name }}</h3>
        
        <div class="flex items-center gap-2 mb-2">
          <div class="flex items-center text-[10px] text-teal-600 font-medium">
            <svg class="w-3 h-3 mr-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            {{ item.prepTime }}
          </div>
          <div class="flex items-center text-[10px] text-orange-500 font-medium">
            <svg class="w-3 h-3 mr-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
            </svg>
            {{ item.rating }}
          </div>
        </div>

        <div class="flex justify-between items-center mt-auto">
          <span class="text-sm font-black text-gray-900">{{ item.price | number:'1.2-2' }}$</span>
          <button class="bg-gray-100 p-1.5 rounded-full hover:bg-teal-50 text-teal-600 transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class MenuCardComponent {
  @Input({ required: true }) item!: MenuItem;
  @Output() onClick = new EventEmitter<MenuItem>();

  onCardClick() {
    this.onClick.emit(this.item);
  }
}
