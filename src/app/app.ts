import { AfterViewInit, Component, signal, HostListener, OnDestroy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LucideAngularModule, Menu, X} from 'lucide-angular';
import { Footer } from './footer/footer';
import { Contato } from './contato/contato';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LucideAngularModule, Footer, Contato],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit {
  protected readonly title = signal('brincando-angular');
  readonly Menu = Menu;
  readonly X = X;

  private readonly ANIMATION_DURATION = 300;
  private readonly HEADER_OFFSET = 96;

  isScrolled = signal(false);
  menuAberto = signal(false);
  menuFechando = signal(false);
  activeSection = signal<string>('hero');

  private closeMenuTimeout?: ReturnType<typeof setTimeout>;

  ngAfterViewInit(): void {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      window.setTimeout(() => this.scrollToSectionById(hash), 0);
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled.set(window.scrollY > 50);
    this.updateActiveSection();
  }

  private updateActiveSection() {
    const sections = ['hero', 'about', 'skills', 'experiencias', 'projetos', 'contact'];
    const headerOffset = 96; // must match the header height used elsewhere
    const currentScroll = window.scrollY + headerOffset + 1;

    for (const sectionId of sections) {
      const element = document.getElementById(sectionId);
      if (!element) continue;

      const offsetTop = element.offsetTop - headerOffset;
      const offsetBottom = offsetTop + element.offsetHeight;

      if (currentScroll >= offsetTop && currentScroll < offsetBottom) {
        this.activeSection.set(sectionId);
        return;
      }
    }

    // If scrolled to (or very near) the bottom, mark last section active
    if ((window.innerHeight + window.scrollY) >= (document.body.scrollHeight - 10)) {
      this.activeSection.set(sections[sections.length - 1]);
    }
  }

  scrollToSection(event: Event, sectionId: string): void {
    event.preventDefault();
    this.closeMenu();
    this.activeSection.set(sectionId);

    window.setTimeout(() => this.scrollToSectionById(sectionId), 0);
    window.history.replaceState(null, '', sectionId === 'hero' ? '/' : `#${sectionId}`);
  }

  private scrollToSectionById(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (!element) {
      window.location.hash = sectionId;
      return;
    }

    const targetTop = Math.max(0, element.getBoundingClientRect().top + window.scrollY - this.HEADER_OFFSET);
    this.animateScroll(targetTop, this.ANIMATION_DURATION);
  }

  private animateScroll(destination: number, duration: number): void {
    const start = window.scrollY;
    const distance = destination - start;
    const startTime = performance.now();

    const ease = (t: number): number => 1 - Math.pow(1 - t, 3);

    const step = (currentTime: number): void => {
      const elapsed = Math.min(duration, currentTime - startTime);
      const progress = ease(elapsed / duration);
      window.scrollTo(0, Math.round(start + distance * progress));

      if (elapsed < duration) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }

  toggleMenu() {
    if (this.closeMenuTimeout) {
      clearTimeout(this.closeMenuTimeout);
    }

    if (this.menuAberto()) {
      this.closeMenu();
    } else {
      this.menuAberto.set(true);
    }
  }

  closeMenu(): void {
    if (!this.menuAberto()) {
      this.menuFechando.set(false);
      return;
    }

    this.menuFechando.set(true);
    this.closeMenuTimeout = setTimeout(() => {
      this.menuAberto.set(false);
      this.menuFechando.set(false);
      this.closeMenuTimeout = undefined;
    }, this.ANIMATION_DURATION);
  }
}
