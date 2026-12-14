import { Injectable, inject } from '@angular/core';

import { CvItem } from './cv-item';
import { DATA } from './data/cv-items.data';
import { FeatureToggleService, FeatureToggles } from '../feature-toggle/feature-toggle.service';

export type CvData = typeof DATA['EN'];
export type GeneralData = CvData['GENERAL'];
export type LanguageItem = CvData['LANGUAGES'][number];
export type ContactData = CvData['CONTACT'];
export type InterestItem = CvData['INTERESTS'][number];

@Injectable()
export class CvItemService {
  public featureToggles!: FeatureToggles;

  private featureToggleService = inject(FeatureToggleService);

  constructor() {
    this.getFeatureToggles();
  }

  private getFeatureToggles(): void {
    this.featureToggles = this.featureToggleService.getFeatureToggles();
  }

  getGeneralData(): GeneralData {
    return this.getDefault().GENERAL;
  }

  getCvItems(): CvItem[] {
    return this.getDefault().CVITEMS;
  }

  getEducationItems(): CvItem[] {
    return this.getDefault().EDUCATION;
  }

  getCertificationItems(): CvItem[] {
    return this.getDefault().CERTIFICATES;
  }

  getProjectItems(): CvItem[] {
    return this.getDefault().PROJECTS;
  }

  getVolunteerItems(): CvItem[] {
    return this.getDefault().VOLUNTEERING;
  }

  getLanguageItems(): LanguageItem[] {
    return this.getDefault().LANGUAGES;
  }

  getContactItems(): ContactData {
    return this.getDefault().CONTACT;
  }

  getInterestItems(): InterestItem[] {
    return this.getDefault().INTERESTS;
  }

  getPublicationItems(): CvItem[] {
    return this.getDefault().PUBLICATIONS;
  }

  getTalkItems(): CvItem[] {
    return this.getDefault().TALKS;
  }

  public getDefault(): CvData {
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
    return (DATA as Record<string, CvData>)[language];
  }

  private handleError(error: any): Promise<any> {
    console.error('An error occurred', error); // for demo purposes only
    return Promise.reject(error.message || error);
  }
}
