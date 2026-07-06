import { Component, signal, OnInit, OnDestroy, HostListener, afterNextRender, inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import {
  LucideAngularModule,
  Zap,
  Search,
  Lightbulb,
  MessageCircle,
  Users,
  Target,
  Layers,
  Eye,
  BookOpen,
  ExternalLink,
  Github,
  ChevronLeft,
  ChevronRight,
  X
} from 'lucide-angular';

interface Star {
  id: number;
  x: number;
  initialY: number;
  currentY: number;
  size: number;
  speed: number;
  isStatic: boolean;
  twinkleDuration: number;
  twinkleDelay: number;
}

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  learnings: string[];
  githubUrl: string;
  images: string[];
  thumbnail: string;
}

@Component({
  selector: 'app-home',
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
  animations: [
    trigger('slideAnimation', [
      transition(':enter', [
        style({
          opacity: 0,
          transform: 'translateY(-12px)',
          overflow: 'hidden'
        }),
        animate('280ms cubic-bezier(0.0, 0.0, 0.2, 1)', style({
          opacity: 1,
          transform: 'translateY(0)'
        }))
      ]),
      transition(':leave', [
        style({
          overflow: 'hidden'
        }),
        animate('220ms cubic-bezier(0.4, 0.0, 1, 1)', style({
          opacity: 0,
          transform: 'translateY(-12px)'
        }))
      ])
    ])
  ]
})
export class Home implements OnInit, OnDestroy {
  readonly letrasAnimadas = signal<string[]>([]);
  readonly isExiting = signal(false);
  readonly age = signal<number>(0);
  readonly showAllSkills = signal<boolean>(false);

  readonly Zap = Zap;
  readonly Search = Search;
  readonly Lightbulb = Lightbulb;
  readonly MessageCircle = MessageCircle;
  readonly Users = Users;
  readonly Target = Target;
  readonly Layers = Layers;
  readonly Eye = Eye;
  readonly BookOpen = BookOpen;
  readonly ExternalLink = ExternalLink;
  readonly Github = Github;
  readonly ChevronLeft = ChevronLeft;
  readonly ChevronRight = ChevronRight;
  readonly X = X;

  readonly projects = signal<Project[]>([
    {
      id: 1,
      title: 'Personal Portfolio',
      description: 'After completing Loiane\'s Modern Angular course and Alura\'s UI for Devs course (where the instructor built a portfolio), I decided to create my own with my own personality and design style. Built from scratch with modern Angular patterns, smooth animations, and a clean aesthetic that reflects who I am as a developer.',
      technologies: ['Angular 18', 'TypeScript', 'Tailwind CSS', 'Lucide Icons', 'CSS Variables', 'Signals API', 'Angular Animations'],
      learnings: [
        'Standalone components architecture without NgModules',
        'Signal-based reactivity for state management',
        'Parallax scroll effects with stars animation',
        'Custom modal system with gallery navigation',
        'Professional hover effects and micro-interactions',
        'CSS theming with variables (--roxo-profundo, --acento-brilhante)',
        'Responsive grid layouts (mobile-first approach)',
        'Angular routing with fragment navigation',
        'TypeScript interfaces for type safety',
        'Component lifecycle with afterNextRender',
        'Platform-aware rendering (SSR compatibility)',
        'Clean and minimalist design principles'
      ],
      githubUrl: 'https://github.com/HenriqueVensighem',
      thumbnail: '/portfolio1.png',
      images: ['/portfolio1.png', '/portfolio2.png']
    },
    {
      id: 2,
      title: 'Modern Angular (In Progress)',
      description: 'Following Loiane Groner\'s comprehensive Modern Angular course (currently in progress). Built a product catalog with shopping cart functionality while learning standalone components, signals, and modern Angular patterns. The project demonstrates TypeScript fundamentals, component architecture, and professional code organization.',
      technologies: ['Angular 18+', 'TypeScript', 'Standalone Components', 'Signals', 'Control Flow Syntax', 'Services'],
      learnings: [
        'Standalone components architecture',
        'TypeScript imports and module system',
        'Component communication and data flow',
        'Signal-based state management',
        'Service injection and dependency management',
        'Angular CLI and development workflow',
        'Debugging TypeScript errors',
        'Professional folder structure and organization',
        'Watch mode and hot reload',
        'Control flow syntax (@if, @for)'
      ],
      githubUrl: 'https://github.com/HenriqueVensighem/Modern-Angular',
      thumbnail: '/projetoAngularModerno.png',
      images: ['/projetoAngularModerno.png']
    }
  ]);

  readonly selectedProject = signal<Project | null>(null);
  readonly currentImageIndex = signal<number>(0);

  private readonly textos = ['Henrique', 'Hevens'];
  private textoAtualIndex = 0;

  readonly stars = signal<Star[]>([]);
  private scrollY = 0;
  private lastScrollUpdate = 0;
  private observer?: IntersectionObserver;
  private readonly platformId = inject(PLATFORM_ID);

  constructor() {
    afterNextRender(() => {
      if (isPlatformBrowser(this.platformId)) {
        this.setupScrollAnimation();
      }
    });
  }

  private setupScrollAnimation(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    const sections = document.querySelectorAll('.glass-card');
    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      const isAlreadyVisible = rect.top < window.innerHeight && rect.bottom > 0;

      if (isAlreadyVisible) {
        section.classList.add('visible');
      }

      this.observer?.observe(section);
    });
  }

  ngOnInit(): void {
    this.calculateAge();
    this.mostrarTexto(this.textos[0]);

    window.setInterval(() => {
      this.trocarTexto();
    }, 4000);

    this.createStars();
  }

  private calculateAge(): void {
    const birthDate = new Date(2007, 1, 2);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    this.age.set(age);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const now = Date.now();
    if (now - this.lastScrollUpdate < 16) {
      return;
    }
    this.lastScrollUpdate = now;

    this.scrollY = window.scrollY;

    const updatedStars = this.stars().map((star) => {
      if (star.isStatic) {
        return { ...star, currentY: star.initialY };
      }

      let newY = (star.initialY - (this.scrollY * star.speed * 0.05)) % 100;
      if (newY < 0) {
        newY += 100;
      }

      return { ...star, currentY: newY };
    });

    this.stars.set(updatedStars);
  }

  private createStars(): void {
    const starCount = 50;
    const starsArray: Star[] = [];

    for (let i = 0; i < starCount; i++) {
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const isStatic = Math.random() < 0.3;
      const speed = isStatic ? 0 : 0.2 + Math.random() * 0.6;
      const size = isStatic ? 1 + Math.random() : 1 + Math.random() * 2;
      const twinkleDuration = 2 + Math.random() * 4;
      const twinkleDelay = Math.random() * 5;

      starsArray.push({
        id: i,
        x,
        initialY: y,
        currentY: y,
        size,
        speed,
        isStatic,
        twinkleDuration,
        twinkleDelay
      });
    }

    this.stars.set(starsArray);
  }

  private trocarTexto(): void {
    this.isExiting.set(true);

    const numLetras = this.letrasAnimadas().length;
    const tempoSaida = numLetras * 80 + 500;

    window.setTimeout(() => {
      this.letrasAnimadas.set([]);
      this.isExiting.set(false);

      window.setTimeout(() => {
        this.textoAtualIndex = (this.textoAtualIndex + 1) % 2;
        this.mostrarTexto(this.textos[this.textoAtualIndex]);
      }, 200);
    }, tempoSaida);
  }

  private mostrarTexto(texto: string): void {
    this.letrasAnimadas.set(texto.split(''));
  }

  toggleShowAllSkills(): void {
    this.showAllSkills.set(!this.showAllSkills());
  }

  openProjectModal(project: Project): void {
    this.selectedProject.set(project);
    this.currentImageIndex.set(0);
    document.body.style.overflow = 'hidden';
  }

  closeProjectModal(): void {
    this.selectedProject.set(null);
    this.currentImageIndex.set(0);
    document.body.style.overflow = '';
  }

  scrollToSection(event: Event, sectionId: string): void {
    event.preventDefault();
    const element = document.getElementById(sectionId);
    if (!element) {
      window.history.replaceState(null, '', sectionId === 'hero' ? '/' : `#${sectionId}`);
      return;
    }

    const targetTop = Math.max(0, element.getBoundingClientRect().top + window.scrollY - 96);
    this.smoothScrollTo(targetTop, 300);
    window.history.replaceState(null, '', sectionId === 'hero' ? '/' : `#${sectionId}`);
  }

  private smoothScrollTo(destination: number, duration: number): void {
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

  nextImage(): void {
    const project = this.selectedProject();
    if (!project) {
      return;
    }

    const currentIndex = this.currentImageIndex();
    const nextIndex = (currentIndex + 1) % project.images.length;
    this.currentImageIndex.set(nextIndex);
  }

  previousImage(): void {
    const project = this.selectedProject();
    if (!project) {
      return;
    }

    const currentIndex = this.currentImageIndex();
    const previousIndex = currentIndex === 0 ? project.images.length - 1 : currentIndex - 1;
    this.currentImageIndex.set(previousIndex);
  }
}
