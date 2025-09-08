import { importProvidersFrom } from '@angular/core';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { TranslateModule } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';

export const TRANSLATE_PROVIDER = [
  provideHttpClient(withInterceptorsFromDi()),
  importProvidersFrom(
    TranslateModule.forRoot() // plus de "loader" ici
  ),
  provideTranslateHttpLoader({
    prefix: './assets/i18n/',
    suffix: '.json',
  }),
];
