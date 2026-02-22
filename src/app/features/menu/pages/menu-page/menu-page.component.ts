import { Component, OnInit, AfterViewInit, ElementRef, ViewChildren, QueryList } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
import { MenuItem } from '../../models/menu-item.model';
import { MENU_ITEMS } from '../../data/menu.data';
import { MenuCardComponent } from '../../components/menu-card/menu-card.component';
import { ProductDetailComponent } from '../../components/product-detail/product-detail.component';

@Component({
  selector: 'app-menu-page',
  standalone: true,
  imports: [CommonModule, MenuCardComponent, ProductDetailComponent],
  template: `
    <div class="menu-page min-h-screen bg-[#D0E0D8]/40 pb-20 font-sans">
      <!-- Header -->
      <header class="px-6 pt-10 pb-6">
        <div class="flex flex-col gap-1 mb-6">
           <p class="text-gray-500 text-sm font-medium tracking-wide">Hola, Olivia 👋</p>
           <h1 class="text-3xl font-black text-gray-800 leading-tight">Bienvenida a <br> Nuestro Menú</h1>
           <p class="text-teal-700/70 text-xs font-semibold mt-1 tracking-tight">EXCELENCIA Y CALIDAD EN CADA PLATO Y BEBIDA</p>
        </div>

        <!-- Categorías -->
        <div class="flex items-center gap-6 overflow-x-auto no-scrollbar py-2">
           <button 
             (click)="filterByCategory('Todos')"
             [class]="'text-lg font-black transition-all ' + (selectedCategory === 'Todos' ? 'text-gray-800 border-b-2 border-gray-800 pb-1' : 'text-gray-400')"
           >
             All
           </button>
           @for (cat of categories.slice(1); track cat) {
             <button 
               (click)="filterByCategory(cat)"
               [class]="'font-bold text-sm whitespace-nowrap transition-all ' + (selectedCategory === cat ? 'text-gray-800 border-b-2 border-gray-800 pb-1' : 'text-gray-400')"
             >
               {{ cat }}
             </button>
           }
        </div>
      </header>

      <!-- Grid de Productos -->
      <div class="grid grid-cols-2 gap-4 px-4">
        @for (item of filteredItems; track item.id) {
          <app-menu-card 
            [item]="item"
            (onClick)="selectItem($event)"
            class="menu-item-anim opacity-0 translate-y-8"
          ></app-menu-card>
        }
      </div>

      <!-- Detail Overlay -->
      @if (selectedItem) {
        <app-product-detail 
          [item]="selectedItem" 
          (onClose)="selectedItem = null"
        ></app-product-detail>
      }
    </div>
  `,
  styles: [`
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  `]
})
export class MenuPageComponent implements OnInit, AfterViewInit {
  items = MENU_ITEMS;
  filteredItems = MENU_ITEMS;
  categories = ['Todos', ...new Set(MENU_ITEMS.map(i => i.category))];
  selectedCategory = 'Todos';
  selectedItem: MenuItem | null = null;

  ngOnInit() {
    this.filteredItems = this.items;
  }

  selectItem(item: MenuItem) {
    this.selectedItem = item;
  }

  ngAfterViewInit() {
    this.animateItems();
  }

  filterByCategory(category: string) {
    this.selectedCategory = category;
    if (category === 'Todos') {
      this.filteredItems = this.items;
    } else {
      this.filteredItems = this.items.filter(i => i.category === category);
    }
    // Pequeño delay para dejar que Angular renderice los nuevos elementos antes de animar
    setTimeout(() => this.animateItems(), 50);
  }

  animateItems() {
    gsap.to('.menu-item-anim', {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power2.out',
      overwrite: true
    });
  }
}
