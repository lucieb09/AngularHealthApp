import {
  calculateBmi, calculateBmr, calculateThr, classifyBmi,
  centimetersToInches, formatHeight, inchesToCentimeters, inchesToFeet,
  kilogramsToPounds, poundsToKilograms,
} from './health-calculations';

describe('BMI filter behavior', () => {
  it('provides a BMI classification function', () => {
    expect(classifyBmi).not.toBeNull();
  });

  it('returns Underweight below 18.5', () => {
    expect(classifyBmi(18.4)).toBe('Underweight');
  });

  it('returns Normal for a BMI from 18.5 to below 25', () => {
    expect(classifyBmi(18.6)).toBe('Normal');
  });

  it('returns Overweight for a BMI from 25 to below 30', () => {
    expect(classifyBmi(26)).toBe('Overweight');
  });

  it('returns Obese for a BMI of at least 30', () => {
    expect(classifyBmi(31)).toBe('Obese');
  });
});

describe('Conversion service behavior', () => {
  it('provides the inch-to-centimeter conversion', () => {
    expect(inchesToCentimeters).not.toBeNull();
  });

  it('exposes inch-to-centimeter conversion as a function', () => {
    expect(typeof inchesToCentimeters).toBe('function');
  });
});

describe('Conversions', () => {
  it('converts 12 inches to 30.48 centimeters', () => {
    expect(inchesToCentimeters(12)).toBeCloseTo(30.48);
  });

  it('converts 12 inches to 1 foot', () => {
    expect(inchesToFeet(12)).toBeCloseTo(1);
  });

  it('converts 50 centimeters to about 19.685 inches', () => {
    expect(centimetersToInches(50)).toBeCloseTo(19.685, 2);
  });

  it('converts 130 pounds to about 58.957 kilograms', () => {
    expect(poundsToKilograms(130)).toBeCloseTo(58.957, 2);
  });

  it('converts 60 kilograms to about 132.3 pounds', () => {
    expect(kilogramsToPounds(60)).toBeCloseTo(132.3);
  });
});

describe('BMI formula service and formula', () => {
  it('provides the BMI calculator', () => {
    expect(calculateBmi).not.toBeNull();
  });

  it('exposes the BMI calculator as a function', () => {
    expect(typeof calculateBmi).toBe('function');
  });

  it('calculates a BMI of 43 for a 5 ft 10 in person weighing 300 pounds', () => {
    expect(calculateBmi({ heightInches: 70, weightPounds: 300 })).toBeCloseTo(43);
  });

  it('calculates a BMI of 18.2 for a 5 ft 8 in person weighing 120 pounds', () => {
    expect(calculateBmi({ heightInches: 68, weightPounds: 120 })).toBeCloseTo(18.2);
  });
});

describe('BMR formula service and formula', () => {
  it('provides the BMR calculator', () => {
    expect(calculateBmr).not.toBeNull();
  });

  it('exposes the BMR calculator as a function', () => {
    expect(typeof calculateBmr).toBe('function');
  });

  it('calculates 1929 for a 40-year-old male at 5 ft 10 in and 200 pounds', () => {
    expect(calculateBmr({ isMale: true, heightInches: 70, weightPounds: 200, ageYears: 40 })).toBe(1929);
  });

  it('calculates 1332 for a 35-year-old female at 5 ft 8 in and 120 pounds', () => {
    expect(calculateBmr({ isMale: false, heightInches: 68, weightPounds: 120, ageYears: 35 })).toBe(1332);
  });
});

describe('Target heart rate formula service and formula', () => {
  it('provides the target heart rate calculator', () => {
    expect(calculateThr).not.toBeNull();
  });

  it('exposes the target heart rate calculator as a function', () => {
    expect(typeof calculateThr).toBe('function');
  });

  it('calculates a range of 90 to 153 for age 40', () => {
    expect(calculateThr(40)).toEqual({ min: 90, max: 153 });
  });
});

describe('Height filter behavior', () => {
  it('provides the height formatter', () => {
    expect(formatHeight).not.toBeNull();
  });

  it('formats 70 inches as 5 ft. 10 in. in U.S. units', () => {
    expect(formatHeight(70, true)).toBe('5 ft. 10 in.');
  });

  it('formats 70 inches as 178 cm. in metric units', () => {
    expect(formatHeight(70, false)).toBe('178 cm.');
  });

  it('skips conversion when metric formatting is requested without conversion', () => {
    expect(formatHeight(70, false, false)).toBe('70 cm.');
  });
});
