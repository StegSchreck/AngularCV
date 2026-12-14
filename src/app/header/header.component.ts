import { ChangeDetectorRef, Component, OnInit, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { CvItemService, GeneralData } from '../cv-item/cv-item.service';
import { LocalizationService, LocalizationData } from '../l10n/l10n.service';
import { MaterialModule } from '../material/material.module';
import { PrintComponent } from '../print/print.component';

@Component({
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.css'],
    standalone: true,
    imports: [CommonModule, RouterModule, MaterialModule, PrintComponent]
})
export class HeaderComponent implements OnInit {
  public l10n!: LocalizationData;
  public generalData!: GeneralData;
  public windowWidth!: number;
  public navLinks: { label: string; location: string; icon: string }[] = [];

  private cvItemService = inject(CvItemService);
  private localizationService = inject(LocalizationService);
  private changeDetectorRef = inject(ChangeDetectorRef);

  constructor() {
    this.localizationService.languageChanged.subscribe(data => {
      this.l10n = data;
      this.generalData = this.cvItemService.getGeneralData();
      this.setNavLinks();
      this.changeDetectorRef.markForCheck();
    });
  }

  ngOnInit() {
    this.l10n = this.localizationService.getDefault();
    this.generalData = this.cvItemService.getGeneralData();
    this.windowWidth = window.innerWidth;
    this.setNavLinks();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    this.windowWidth = (event.target as Window).innerWidth;
  }

  private setNavLinks() {
    this.navLinks = [
      { label: this.l10n.header.menu_overview, location: 'overview', icon: 'person' },
      { label: this.l10n.header.menu_experience, location: 'experience', icon: 'history' },
      { label: this.l10n.header.menu_education, location: 'education', icon: 'school' },
      { label: this.l10n.header.menu_projects, location: 'projects', icon: 'developer_board' },
      { label: this.l10n.header.menu_publications, location: 'publications', icon: 'chrome_reader_mode' },
      { label: this.l10n.header.menu_volunteering, location: 'volunteering', icon: 'favorite' },
      { label: this.l10n.header.menu_contact, location: 'contact', icon: 'contact_mail' },
    ];
  }

}
