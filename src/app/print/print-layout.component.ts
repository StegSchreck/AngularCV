import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CvItemService, GeneralData, ContactData, LanguageItem } from '../cv-item/cv-item.service';
import { LocalizationService, LocalizationData } from '../l10n/l10n.service';
import { CvItem } from '../cv-item/cv-item';
import { MaterialModule } from '../material/material.module';

@Component({
  selector: 'app-print-layout',
  templateUrl: './print-layout.component.html',
  styleUrls: ['./print-layout.component.css'],
  standalone: true,
  imports: [CommonModule, MaterialModule]
})
export class PrintLayoutComponent implements OnInit {
  public l10n!: LocalizationData;
  public generalData!: GeneralData;
  public contactItems?: ContactData;
  public cvItems: CvItem[] = [];
  public educationItems: CvItem[] = [];
  public certificationItems: CvItem[] = [];
  public languageItems: LanguageItem[] = [];
  public talkItems: CvItem[] = [];
  public projectItems: CvItem[] = [];
  public volunteerItems: CvItem[] = [];

  private cvItemService = inject(CvItemService);
  private localizationService = inject(LocalizationService);
  private changeDetectorRef = inject(ChangeDetectorRef);

  constructor() {
    this.localizationService.languageChanged.subscribe(data => {
      this.l10n = data;
      this.loadData();
      this.changeDetectorRef.markForCheck();
    });
  }

  ngOnInit() {
    this.l10n = this.localizationService.getDefault();
    this.loadData();
  }

  private loadData(): void {
    this.generalData = this.cvItemService.getGeneralData();
    this.contactItems = this.cvItemService.getContactItems();

    this.cvItems = this.cvItemService.getCvItems();
    this.educationItems = this.cvItemService.getEducationItems();
    this.certificationItems = this.cvItemService.getCertificationItems();
    this.languageItems = this.cvItemService.getLanguageItems();
    this.talkItems = this.cvItemService.getTalkItems();
    this.projectItems = this.cvItemService.getProjectItems();
    this.volunteerItems = this.cvItemService.getVolunteerItems();
  }
}
