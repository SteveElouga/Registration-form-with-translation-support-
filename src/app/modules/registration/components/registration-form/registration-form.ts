import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {TranslateModule, TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'app-registration-form',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './registration-form.html',
  styleUrls: ['./registration-form.scss']
})
export class RegistrationFormComponent {
  name = '';
  email = '';
  readonly languages: LanguageCode[] = ['en', 'fr'] as const;
  selectedLang: LanguageCode = 'en';

  constructor(public translate: TranslateService) {
    translate.addLangs(this.languages);
    translate.setFallbackLang('en');

    this.selectedLang = this.normalizeLang(translate.getBrowserLang());
    translate.use(this.selectedLang);
  }

  /** Convertit toute string en 'en' | 'fr' */
  private normalizeLang(lang?: string): LanguageCode {
    return lang === 'fr' ? 'fr' : 'en';
  }

  /** Accepte string (depuis ngModel) et normalise */
  switchLanguage(lang: string): void {
    const code = this.normalizeLang(lang);
    this.selectedLang = code;
    this.translate.use(code);
  }

  onSubmit(): void {
    alert(`Name: ${this.name}, Email: ${this.email}`);
  }
}
