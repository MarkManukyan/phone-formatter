import PhoneFormatter from '../src/PhoneFormatter';

test('should format russian phone starting with 8', () => {
    const formatter = new PhoneFormatter();
    expect(formatter.formatPhone('8 (927) 000-00-00')).toBe('+79270000000');
});

test('should format russian phone starting with +7', () => {
    const formatter = new PhoneFormatter();
    expect(formatter.formatPhone('+7 960 000 00 00')).toBe('+79600000000');
});

test('should format international phone', () => {
    const formatter = new PhoneFormatter();
    expect(formatter.formatPhone('+86 000 000 0000')).toBe('+860000000000');
});

test('should format phone without spaces', () => {
    const formatter = new PhoneFormatter();
    expect(formatter.formatPhone('89270000000')).toBe('+79270000000');
});

test('should handle phone with mixed symbols', () => {
    const formatter = new PhoneFormatter();
    expect(formatter.formatPhone('8-927-000-00-00')).toBe('+79270000000');
});

test('should handle empty string', () => {
    const formatter = new PhoneFormatter();
    expect(formatter.formatPhone('')).toBe('+');
});