import { ChangeDetectorRef, Component, Input, OnInit, inject } from '@angular/core';
import { CvItem } from './cv-item';
import { LocalizationService, LocalizationData } from '../l10n/l10n.service';
import { FeatureToggleService, FeatureToggles } from '../feature-toggle/feature-toggle.service';
import { MaterialModule } from '../material/material.module';
import { MatBadgeModule } from '@angular/material/badge';
import { CvItemDirective } from './cv-item.directive';

@Component({
    selector: 'app-cv-item',
    templateUrl: './cv-item.component.html',
    styleUrls: ['./cv-item.component.css'],
    standalone: true,
    imports: [MaterialModule, MatBadgeModule, CvItemDirective]
})
export class CvItemComponent implements OnInit {
    @Input() cvItem?: CvItem;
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

    private getLocalization(): void {
        this.l10n = this.localizationService.getDefault();
    }

    private getFeatureToggles(): void {
        this.featureToggles = this.featureToggleService.getFeatureToggles();
    }

    ngOnInit() {
        this.getLocalization();
        this.getFeatureToggles();
    }

    public toggleDetails(event: Event) {
        event.stopPropagation();
        const card = (event.currentTarget as HTMLElement | null)?.closest('.cv-card');
        if (card) {
            card.classList.toggle('closed');
            card.classList.toggle('opened');
        }
    }
}
