import { Component, Input, Output, EventEmitter, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuItem } from '../../models/menu-item.model';
import { gsap } from 'gsap';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="product-detail-overlay fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm opacity-0">
      <div class="product-detail-container bg-white w-full sm:max-w-md sm:rounded-3xl h-[92vh] sm:h-auto overflow-hidden flex flex-col translate-y-full shadow-2xl">
        
        <!-- Header Image & Close -->
        <div class="relative h-[40vh] sm:h-64">
          <img [src]="item.image" [alt]="item.name" class="w-full h-full object-cover">
          <button (click)="close()" class="absolute top-6 left-6 bg-white/90 backdrop-blur p-2 rounded-2xl shadow-lg active:scale-95 transition-transform">
            <svg class="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
            </svg>
          </button>
          <div class="absolute bottom-6 right-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-2xl shadow-sm">
             <span class="text-xl font-black text-gray-900">{{ item.price | number:'1.2-2' }}$</span>
          </div>
        </div>

        <!-- Content -->
        <div class="p-8 flex flex-col flex-grow bg-white rounded-t-[32px] -mt-8 relative z-10 overflow-y-auto">
          <div class="flex justify-between items-start mb-4">
            <div>
              <h2 class="text-2xl font-black text-gray-900 leading-tight mb-1">{{ item.name }}</h2>
              <p class="text-teal-600 font-bold text-sm uppercase tracking-wider">{{ item.category }}</p>
            </div>
            <div class="flex items-center bg-orange-50 px-3 py-1.5 rounded-xl border border-orange-100">
              <svg class="w-4 h-4 text-orange-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
              </svg>
              <span class="text-sm font-bold text-orange-700">{{ item.rating }}</span>
            </div>
          </div>

          <div class="flex items-center gap-6 mb-8 py-4 border-y border-gray-50">
            <div class="flex flex-col">
              <span class="text-xs text-gray-400 font-bold uppercase mb-1">Preparación</span>
              <span class="text-sm font-black text-gray-700 flex items-center">
                <svg class="w-4 h-4 mr-1 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                {{ item.prepTime }}
              </span>
            </div>
            <div class="w-px h-8 bg-gray-100"></div>
            <div class="flex flex-col">
              <span class="text-xs text-gray-400 font-bold uppercase mb-1">Calorías</span>
              <span class="text-sm font-black text-gray-700">~ 450 kcal</span>
            </div>
          </div>

          <div class="mb-8">
            <h4 class="text-xs text-gray-400 font-bold uppercase mb-3 tracking-widest">Información</h4>
            <p class="text-gray-600 leading-relaxed">
              {{ item.description }}. Elaborado con los mejores ingredientes seleccionados para garantizar la frescura y el sabor auténtico de nuestra cocina. Un plato pensado para los amantes del buen comer.
            </p>
          </div>

          <div class="mt-auto pt-4 flex gap-4">
             <div class="flex items-center bg-gray-50 rounded-2xl px-4 py-2 border border-gray-100">
               <button class="text-xl font-bold text-gray-900 w-6 active:scale-90">-</button>
               <span class="mx-4 font-black text-lg">1</span>
               <button class="text-xl font-bold text-gray-900 w-6 active:scale-90">+</button>
             </div>
             <button class="flex-grow bg-[#1A1A1A] text-white py-5 rounded-3xl font-black text-sm uppercase tracking-wider shadow-xl shadow-black/10 active:scale-[0.98] transition-all">
                Agregar al carrito
             </button>
          </div>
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
export class ProductDetailComponent implements AfterViewInit {
  @Input({ required: true }) item!: MenuItem;
  @Output() onClose = new EventEmitter<void>();

  ngAfterViewInit() {
    this.openAnimate();
  }

  private openAnimate() {
    const tl = gsap.timeline();
    tl.to('.product-detail-overlay', {
      opacity: 1,
      duration: 0.3,
      ease: 'power2.out'
    });
    tl.to('.product-detail-container', {
      y: 0,
      duration: 0.5,
      ease: 'back.out(1.2)'
    }, '-=0.1');
  }

  close() {
    const tl = gsap.timeline({
      onComplete: () => this.onClose.emit()
    });
    tl.to('.product-detail-container', {
      y: '100%',
      duration: 0.4,
      ease: 'power2.in'
    });
    tl.to('.product-detail-overlay', {
      opacity: 0,
      duration: 0.3,
      ease: 'power2.in'
    }, '-=0.2');
  }
}
