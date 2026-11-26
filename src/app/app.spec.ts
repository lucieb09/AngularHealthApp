import { ComponentFixture, TestBed } from '@angular/core/testing';
import { App } from './app';
import { HealthStateService } from './services/health-state.service';

describe('Formula controller behavior in the Angular component', () => {
  let fixture: ComponentFixture<App>;
  let state: HealthStateService;
  let app: App;
  const page = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const text = (): string => page().textContent ?? '';

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    fixture = TestBed.createComponent(App);
    app = fixture.componentInstance;
    state = TestBed.inject(HealthStateService);
    fixture.detectChanges();
  });

  it('creates the health calculator and shows the default estimates', () => {
    expect(app).not.toBeNull();
    expect(text()).toContain('Health Calculator');
    expect(text()).toContain('1365');
    expect(text()).toContain('25.4');
    expect(text()).toContain('90–153');
  });

  it('exposes the unit-of-measure state used by the component', () => {
    expect(app.isUsMeasure).not.toBeNull();
  });

  it('exposes the user profile state used by the component', () => {
    expect(app.profile).not.toBeNull();
  });

  it('calculates a BMR of 1929 for a 40-year-old male at 5 ft 10 in and 200 pounds', () => {
    state.profile.set({ isMale: true, heightInches: 70, weightPounds: 200, ageYears: 40 });
    fixture.detectChanges();
    expect(app.bmr()).toBeCloseTo(1929);
  });

  it('calculates a BMI of 18.2 for a 5 ft 8 in person weighing 120 pounds', () => {
    state.profile.set({ isMale: true, heightInches: 68, weightPounds: 120, ageYears: 40 });
    fixture.detectChanges();
    expect(app.bmi()).toBeCloseTo(18.2);
  });

  it('calculates a target heart rate from 90 to 153 at age 40', () => {
    state.profile.set({ isMale: true, heightInches: 68, weightPounds: 120, ageYears: 40 });
    fixture.detectChanges();
    expect(app.targetHeartRate()).toEqual({ min: 90, max: 153 });
  });
});

describe('Unit of measure controller behavior in the Angular component', () => {
  let fixture: ComponentFixture<App>;
  let state: HealthStateService;
  let app: App;
  const page = (): HTMLElement => fixture.nativeElement as HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    fixture = TestBed.createComponent(App);
    app = fixture.componentInstance;
    state = TestBed.inject(HealthStateService);
    fixture.detectChanges();
  });

  it('creates the unit-of-measure component', () => {
    expect(app).not.toBeNull();
  });

  it('uses the unit-of-measure service when switching units', () => {
    const button = page().querySelector('.toggle-button') as HTMLButtonElement;
    button.click();
    fixture.detectChanges();
    expect(state.isUsMeasure()).toBe(false);
    expect(app.heightValue()).toBeCloseTo(152.4);
    expect(state.profile().heightInches).toBe(60);
    expect(state.profile().weightPounds).toBe(130);
    expect(page().textContent).toContain('kgs.');
  });
});

describe('User profile controller behavior in the Angular component', () => {
  let fixture: ComponentFixture<App>;
  let state: HealthStateService;
  let app: App;
  const page = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const input = (selector: string): HTMLInputElement => page().querySelector(selector) as HTMLInputElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    fixture = TestBed.createComponent(App);
    app = fixture.componentInstance;
    state = TestBed.inject(HealthStateService);
    fixture.detectChanges();
  });

  it('creates the user profile component', () => {
    expect(app).not.toBeNull();
  });

  it('exposes the user profile service through the component', () => {
    expect(app.profile).toBe(state.profile);
  });

  it('exposes the unit-of-measure service through the component', () => {
    expect(app.isUsMeasure).toBe(state.isUsMeasure);
  });

  it('converts displayed height through the domain conversion functions', () => {
    state.toggleMeasure();
    fixture.detectChanges();
    expect(app.heightValue()).toBeCloseTo(152.4);
    expect(state.profile().heightInches).toBe(60);
  });

  it('exposes a 24-inch minimum height in U.S. units', () => {
    expect(app.heightMinimum()).toBe(24);
  });

  it('exposes an 84-inch maximum height in U.S. units', () => {
    expect(app.heightMaximum()).toBe(84);
  });

  it('exposes 60 inches by default and updates height from the slider', () => {
    expect(app.heightValue()).toBe(60);
    const height = input('#height');
    height.value = '70';
    height.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(state.profile().heightInches).toBe(70);
    expect(page().textContent).toContain('5 ft. 10 in.');
  });

  it('exposes a 60-centimeter minimum height in metric units', () => {
    state.toggleMeasure();
    fixture.detectChanges();
    expect(app.heightMinimum()).toBe(60);
  });

  it('exposes a 215-centimeter maximum height in metric units', () => {
    state.toggleMeasure();
    fixture.detectChanges();
    expect(app.heightMaximum()).toBe(215);
  });

  it('converts the default height to about 152.4 centimeters', () => {
    state.toggleMeasure();
    fixture.detectChanges();
    expect(app.heightValue()).toBeCloseTo(152.4);
  });

  it('exposes a 20-pound minimum weight in U.S. units', () => {
    expect(app.weightMinimum()).toBe(20);
  });

  it('exposes a 400-pound maximum weight in U.S. units', () => {
    expect(app.weightMaximum()).toBe(400);
  });

  it('exposes 130 pounds by default', () => {
    expect(input('#weight').value).toBe('130');
  });

  it('exposes a 9-kilogram minimum weight in metric units', () => {
    state.toggleMeasure();
    fixture.detectChanges();
    expect(app.weightMinimum()).toBe(9);
  });

  it('exposes a 182-kilogram maximum weight in metric units', () => {
    state.toggleMeasure();
    fixture.detectChanges();
    expect(app.weightMaximum()).toBe(182);
  });

  it('displays the default weight as about 58.957 kilograms', () => {
    app.toggleMeasure();
    fixture.detectChanges();
    expect(Number(input('#weight').value)).toBeCloseTo(58.957, 2);
  });

  it('updates the profile for valid weight in both unit systems', () => {
    const weight = input('#weight');
    weight.value = '100';
    weight.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(state.profile().weightPounds).toBe(100);

    const buttons = page().querySelectorAll('.toggle-button');
    (buttons[0] as HTMLButtonElement).click();
    fixture.detectChanges();
    const metricWeight = input('#weight');
    metricWeight.value = '60';
    metricWeight.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(state.profile().weightPounds).toBe(132.3);
  });

  it('keeps the last valid weight for out-of-range and non-numeric values', () => {
    const weight = input('#weight');
    weight.value = '0';
    weight.dispatchEvent(new Event('input'));
    weight.value = 'invalid';
    weight.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(state.profile().weightPounds).toBe(130);
  });

  it('accepts age values from 13 through 120', () => {
    const age = input('#age');
    age.value = '13';
    age.dispatchEvent(new Event('input'));
    age.value = '120';
    age.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(state.profile().ageYears).toBe(120);
  });

  it('keeps the last valid age after out-of-range or non-numeric input', () => {
    const age = input('#age');
    age.value = '12';
    age.dispatchEvent(new Event('input'));
    age.value = 'invalid';
    age.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(state.profile().ageYears).toBe(40);
    expect(age.validity.valid).toBe(false);
  });
});

describe('Gender filter behavior in the Angular component', () => {
  let fixture: ComponentFixture<App>;
  let state: HealthStateService;
  let app: App;
  const page = (): HTMLElement => fixture.nativeElement as HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    fixture = TestBed.createComponent(App);
    app = fixture.componentInstance;
    state = TestBed.inject(HealthStateService);
    fixture.detectChanges();
  });

  it('provides the gender label', () => {
    expect(app.genderLabel).not.toBeNull();
  });

  it('shows Female for a null gender value', () => {
    state.profile.set({ ...state.profile(), isMale: null as unknown as boolean });
    fixture.detectChanges();
    expect(app.genderLabel).toBe('Female');
    expect(page().textContent).toContain('Female');
  });

  it('shows Male when the profile is male', () => {
    state.profile.set({ ...state.profile(), isMale: true });
    fixture.detectChanges();
    expect(app.genderLabel).toBe('Male');
  });

  it('shows Female when the profile is female', () => {
    state.profile.set({ ...state.profile(), isMale: false });
    fixture.detectChanges();
    expect(app.genderLabel).toBe('Female');
  });
});

describe('Unit of measure filter behavior in the Angular component', () => {
  let fixture: ComponentFixture<App>;
  let state: HealthStateService;
  const page = (): HTMLElement => fixture.nativeElement as HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    fixture = TestBed.createComponent(App);
    state = TestBed.inject(HealthStateService);
    fixture.detectChanges();
  });

  it('provides the unit-of-measure signal', () => {
    expect(state.isUsMeasure).not.toBeNull();
  });

  it('shows Metric for a null unit value', () => {
    state.isUsMeasure.set(null as unknown as boolean);
    fixture.detectChanges();
    expect(page().textContent).toContain('Metric');
  });

  it('shows U.S. for a truthy unit value', () => {
    state.setIsUsMeasure(true);
    fixture.detectChanges();
    expect(page().textContent).toContain('U.S.');
  });

  it('shows Metric for a false unit value', () => {
    state.setIsUsMeasure(false);
    fixture.detectChanges();
    expect(page().textContent).toContain('Metric');
  });
});

describe('Weight filter behavior in the Angular component', () => {
  let fixture: ComponentFixture<App>;
  let state: HealthStateService;
  let app: App;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    fixture = TestBed.createComponent(App);
    app = fixture.componentInstance;
    state = TestBed.inject(HealthStateService);
    fixture.detectChanges();
  });

  it('provides the weight unit label', () => {
    expect(app.weightUnit).not.toBeNull();
  });

  it('shows lbs. for U.S. units', () => {
    expect(app.weightUnit()).toBe('lbs.');
  });

  it('shows kgs. for metric units', () => {
    state.toggleMeasure();
    fixture.detectChanges();
    expect(app.weightUnit()).toBe('kgs.');
  });
});
