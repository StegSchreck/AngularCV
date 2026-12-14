import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { LocalizationService, LocalizationData } from '../l10n/l10n.service';
import { FeatureToggleService, FeatureToggles } from '../feature-toggle/feature-toggle.service';
import { MaterialModule } from '../material/material.module';

@Component({
    selector: 'app-print',
    templateUrl: './print.component.html',
    styleUrls: ['./print.component.css'],
    standalone: true,
    imports: [MaterialModule]
})
export class PrintComponent implements OnInit {
  public l10n!: LocalizationData;
  public featureToggles!: FeatureToggles;

  private localizationService = inject(LocalizationService);
  private featureToggleService = inject(FeatureToggleService);
  private changeDetectorRef = inject(ChangeDetectorRef);

  constructor() {
    this.localizationService.languageChanged.subscribe((data) => {
      this.l10n = data;
      this.changeDetectorRef.markForCheck();
    });
  }

  ngOnInit() {
    this.l10n = this.localizationService.getDefault();
    this.featureToggles = this.featureToggleService.getFeatureToggles();
  }

  public print() {
    window.print();
  }
}
