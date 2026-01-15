import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Language, TRANSLATIONS, Translations } from '../models/language.model';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private currentLangSubject = new BehaviorSubject<Language>('en');
  currentLang$ = this.currentLangSubject.asObservable();

  constructor() {
    const saved = localStorage.getItem('app_lang') as Language;
    if (saved && (saved === 'en' || saved === 'pt')) {
      this.currentLangSubject.next(saved);
    } else {
      const browserLang = navigator.language.startsWith('pt') ? 'pt' : 'en';
      this.currentLangSubject.next(browserLang);
    }
  }

  setLanguage(lang: Language): void {
    localStorage.setItem('app_lang', lang);
    this.currentLangSubject.next(lang);
  }

  get t(): Translations {
    return TRANSLATIONS[this.currentLangSubject.value];
  }

  get currentLang(): Language {
    return this.currentLangSubject.value;
  }
}
