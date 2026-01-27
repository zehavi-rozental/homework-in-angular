import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appColorDirective]',
  standalone: true
})
export class ColorDirectiveDirective {

  constructor(private el: ElementRef, private renderer: Renderer2) {
   
  }

  @HostListener('mouseenter') onMouseEnter() {
    // עם mouseenter - כל האלמנט אדום
    this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', 'red');
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.renderer.removeStyle(this.el.nativeElement, 'backgroundColor');
    this.renderer.setStyle(this.el.nativeElement, 'borderRight', '3px solid red');
  }
}
