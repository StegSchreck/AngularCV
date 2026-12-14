import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';

import { LocalizationService, LocalizationData } from '../l10n/l10n.service';
import { FeatureToggleService, FeatureToggles } from '../feature-toggle/feature-toggle.service';
import { CvItemService, ContactData } from '../cv-item/cv-item.service';
import { MaterialModule } from '../material/material.module';
import { AboutComponent } from '../about/about.component';

@Component({
    selector: 'app-contact',
    templateUrl: './contact.component.html',
    styleUrls: ['./contact.component.css'],
    standalone: true,
    imports: [MaterialModule, AboutComponent]
})
export class ContactComponent implements OnInit {
  public l10n!: LocalizationData;
  public featureToggles!: FeatureToggles;
  public contactItems?: ContactData;

  private localizationService = inject(LocalizationService);
  private featureToggleService = inject(FeatureToggleService);
  private cvItemService = inject(CvItemService);
  private changeDetectorRef = inject(ChangeDetectorRef);

  constructor() {
    this.localizationService.languageChanged.subscribe((data) => {
      this.l10n = data;
      this.getItems();
      this.changeDetectorRef.markForCheck();
    });
  }

  private getLocalization(): void {
    this.l10n = this.localizationService.getDefault();
  }

  private getFeatureToggles(): void {
    this.featureToggles = this.featureToggleService.getFeatureToggles();
  }

  private getItems(): void {
    this.contactItems = this.cvItemService.getContactItems();
  }

  ngOnInit() {
    this.getLocalization();
    this.getFeatureToggles();
    this.getItems();
  }

}
