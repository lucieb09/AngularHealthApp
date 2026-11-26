import { TestBed } from '@angular/core/testing';
import { HealthStateService } from './health-state.service';

describe('Unit of measure service and state', () => {
  let state: HealthStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [HealthStateService] });
    state = TestBed.inject(HealthStateService);
  });

  it('provides the unit-of-measure state', () => {
    expect(state.isUsMeasure).not.toBeNull();
  });

  it('defaults to U.S. units with metric units disabled', () => {
    expect(state.isUsMeasure()).toBe(true);
    expect(state.isMetricMeasure()).toBe(false);
  });

  it('starts in U.S. units', () => {
    expect(state.isUsMeasure()).toEqual(true);
  });

  it('toggles the default unit state to metric', () => {
    state.toggleMeasure();
    expect(state.isUsMeasure()).toBe(false);
  });

  it('setting metric units resets the U.S. setting', () => {
    state.setIsMetricMeasure(true);
    expect(state.isUsMeasure()).toBe(false);
  });

  it('normalizes a truthy metric setting to true', () => {
    state.setIsMetricMeasure('true');
    expect(state.isUsMeasure()).toBe(false);
  });

  it('normalizes a falsy metric setting to false', () => {
    state.setIsMetricMeasure(0);
    expect(state.isUsMeasure()).toBe(true);
  });
});

describe('User profile service and state', () => {
  let state: HealthStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [HealthStateService] });
    state = TestBed.inject(HealthStateService);
  });

  it('provides the user profile state', () => {
    expect(state.profile).not.toBeNull();
  });

  it('includes an isMale property in the profile', () => {
    expect(state.profile().isMale).toBeDefined();
  });

  it('defaults to male and not female', () => {
    expect(state.profile().isMale).toEqual(true);
    expect(state.isFemale()).toBe(false);
  });

  it('toggles gender from male to female', () => {
    state.toggleGender();
    expect(state.profile().isMale).toBe(false);
  });

  it('setting female resets the male state', () => {
    state.setIsFemale(true);
    expect(state.profile().isMale).toBe(false);
    expect(state.isFemale()).toBe(true);
  });

  it('normalizes a truthy male setting to true', () => {
    state.setIsMale('true');
    expect(state.profile().isMale).toBe(true);
  });

  it('normalizes a falsy male setting to false', () => {
    state.setIsMale(0);
    expect(state.profile().isMale).toBe(false);
  });

  it('defaults to 60 inches of height', () => {
    expect(state.profile().heightInches).toBe(60);
  });

  it('defaults to 130 pounds of weight', () => {
    expect(state.profile().weightPounds).toBe(130);
  });

  it('defaults to 40 years of age', () => {
    expect(state.profile().ageYears).toBe(40);
  });
});
