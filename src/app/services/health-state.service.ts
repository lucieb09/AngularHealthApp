import { computed, Injectable, signal } from '@angular/core';
import { centimetersToInches, kilogramsToPounds, UserProfile } from '../domain/health-calculations';

@Injectable({ providedIn: 'root' })
export class HealthStateService {
  readonly isUsMeasure = signal(true);
  readonly isMetricMeasure = computed(() => !this.isUsMeasure());
  readonly profile = signal<UserProfile>({ isMale: true, heightInches: 60, weightPounds: 130, ageYears: 40 });
  readonly isFemale = computed(() => !this.profile().isMale);

  setIsUsMeasure(value: unknown): void {
    this.isUsMeasure.set(Boolean(value));
  }

  setIsMetricMeasure(value: unknown): void {
    this.setIsUsMeasure(!Boolean(value));
  }

  setIsMale(value: unknown): void {
    this.profile.update((profile) => ({ ...profile, isMale: Boolean(value) }));
  }

  setIsFemale(value: unknown): void {
    this.setIsMale(!Boolean(value));
  }

  toggleMeasure(): void { this.setIsUsMeasure(!this.isUsMeasure()); }
  toggleGender(): void { this.setIsMale(!this.profile().isMale); }

  setHeightFromDisplay(value: string): void {
    const displayed = Number(value);
    if (!Number.isFinite(displayed)) return;
    const heightInches = this.isUsMeasure() ? displayed : centimetersToInches(displayed);
    this.profile.update((profile) => ({ ...profile, heightInches }));
  }

  setWeightFromDisplay(value: string): void {
    if (value.trim() === '') return;
    const displayed = Number(value);
    if (!Number.isFinite(displayed)) return;
    const weightPounds = this.isUsMeasure() ? displayed : kilogramsToPounds(displayed);
    if (weightPounds < 20 || weightPounds > 400) return;
    this.profile.update((profile) => ({ ...profile, weightPounds }));
  }

  setAge(value: string): void {
    if (value.trim() === '') return;
    const ageYears = Number(value);
    if (!Number.isFinite(ageYears) || ageYears < 13 || ageYears > 120) return;
    this.profile.update((profile) => ({ ...profile, ageYears }));
  }
}
