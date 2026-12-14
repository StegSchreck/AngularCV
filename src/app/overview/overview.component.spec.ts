import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { NgZone, provideZoneChangeDetection } from '@angular/core';

import { MaterialModule } from '../material/material.module';
import { LocalizationService } from '../l10n/l10n.service';
import { FeatureToggleService } from '../feature-toggle/feature-toggle.service';
import { CvItemService } from '../cv-item/cv-item.service';

import { OverviewComponent } from './overview.component';

describe('OverviewComponent', () => {
  let component: OverviewComponent;
  let fixture: ComponentFixture<OverviewComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [ MaterialModule, OverviewComponent ],
      declarations: [],
      providers: [ provideZoneChangeDetection(), CvItemService, FeatureToggleService, LocalizationService ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OverviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });

  it('updates the rendered language immediately when the change originates outside Angular', async () => {
    const localizationService = TestBed.inject(LocalizationService);
    const ngZone = TestBed.inject(NgZone);

    fixture.autoDetectChanges();
    localizationService.change('EN');
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Overview');

    ngZone.runOutsideAngular(() => localizationService.change('DE'));
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain('Überblick');
  });
});
