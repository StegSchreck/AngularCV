import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CvItemService, LanguageItem } from '../cv-item/cv-item.service';
import { LocalizationService, LocalizationData } from '../l10n/l10n.service';
import { CvItem } from '../cv-item/cv-item';
import { MaterialModule } from '../material/material.module';
import { CvItemComponent } from '../cv-item/cv-item.component';

@Component({
    selector: 'app-education',
    templateUrl: './education.component.html',
    styleUrls: ['./education.component.css'],
    standalone: true,
    imports: [MaterialModule, CvItemComponent]
})
export class EducationComponent implements OnInit {
  public l10n!: LocalizationData;
  public educationItems: CvItem[] = [];
  public certificationItems: CvItem[] = [];
  public languageItems: LanguageItem[] = [];

  private cvItemService = inject(CvItemService);
  private localizationService = inject(LocalizationService);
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

  private getItems(): void {
    this.educationItems = this.cvItemService.getEducationItems();
    this.certificationItems = this.cvItemService.getCertificationItems();
    this.languageItems = this.cvItemService.getLanguageItems();
  }

  ngOnInit() {
    this.getLocalization();
    this.getItems();
  }

  public getLanguageLevelDescription(level: number | string): string {
    const numericLevel = Number(level);
    // 100% = NATIVE;  80-99% = FLUENT;  60-79% = ADVANCED;  40-59% = INTERMEDIATE;  20-39% = ELEMENTARY;  0-19% = BEGINNER
    if (numericLevel >= 100) {
      return this.l10n.education.language_level.native;
    } else if (numericLevel >= 80) {
      return this.l10n.education.language_level.fluent;
    } else if (numericLevel >= 60) {
      return this.l10n.education.language_level.advanced;
    } else if (numericLevel >= 40) {
      return this.l10n.education.language_level.intermediate;
    } else if (numericLevel >= 20) {
      return this.l10n.education.language_level.elementary;
    } else {
      return this.l10n.education.language_level.beginner;
    }
  }
}
