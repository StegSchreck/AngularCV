import { Injectable } from '@angular/core';

import { FEATURE_TOGGLES } from './feature-toggles.data';

export type FeatureToggles = typeof FEATURE_TOGGLES;

@Injectable()
export class FeatureToggleService {

  constructor() { }

  public getFeatureToggles() {
    return FEATURE_TOGGLES;
  }

  private handleError(error: any): Promise<any> {
    console.error('An error occurred', error); // for demo purposes only
    return Promise.reject(error.message || error);
  }
}
