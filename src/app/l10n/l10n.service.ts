import { Injectable, EventEmitter, Output, inject } from '@angular/core';

import { L10N as DATA } from './l10n.data';
import { FeatureToggleService, FeatureToggles } from '../feature-toggle/feature-toggle.service';

export type LocalizationData = typeof DATA['EN'];

@Injectable()
export class LocalizationService {
  @Output() languageChanged: EventEmitter<LocalizationData> = new EventEmitter();
  public featureToggles!: FeatureToggles;

  private featureToggleService = inject(FeatureToggleService);

  constructor() {
    this.getFeatureToggles();
  }

  private getFeatureToggles(): void {
    this.featureToggles = this.featureToggleService.getFeatureToggles();
  }

  public getDefault(): LocalizationData {
    let language = this.featureToggles.default_language;
    try {
      const stored = localStorage.getItem('l10n');
      if (stored) {
        const stored_language = JSON.parse(stored).language;
        if (Object.prototype.hasOwnProperty.call(DATA, stored_language)) {
          language = stored_language;
        }
      }
    } catch (err) { }
    return (DATA as Record<string, LocalizationData>)[language];
  }

  public change(language: string) {
    if (Object.prototype.hasOwnProperty.call(DATA, language)) {
      localStorage.setItem('l10n', JSON.stringify({ language: language }));
      this.languageChanged.emit((DATA as Record<string, LocalizationData>)[language]);
    }
  }
}
