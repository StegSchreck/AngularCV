import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { LocalizationService, LocalizationData } from './l10n.service';
import { FeatureToggleService, FeatureToggles } from '../feature-toggle/feature-toggle.service';
import { MaterialModule } from '../material/material.module';
import { L10N } from './l10n.data';

@Component({
    selector: 'app-l10n',
    templateUrl: './l10n.component.html',
    styleUrls: ['./l10n.component.css'],
    standalone: true,
    imports: [MaterialModule]
})
export class LocalizationComponent implements OnInit {
    public l10n!: LocalizationData;
    public featureToggles!: FeatureToggles;
    public l10n_languages: { id: string, name: string }[] = [];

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
        this.getLanguages();
    }

    private getLanguages(): void {
        for (const lang of Object.keys(L10N) as (keyof typeof L10N)[]) {
            this.l10n_languages.push({
                id: lang,
                name: L10N[lang].language_name,
            });
        }
    }

    public changeLocalization(language: string) {
        this.localizationService.change(language);
    }
}
