import { calculateOrderTax } from '../src/app';

describe('TDD: calculateOrderTax (Red-Green-Refactor)', () => {
    // Stage 1: RED (Write test first, it fails)
    // Stage 2: GREEN (Implement simple logic, it passes)
    
    test('should calculate 20% tax for positive amount', () => {
        expect(calculateOrderTax(100)).toBe(20);
    });

    test('should round tax to 2 decimal places', () => {
        expect(calculateOrderTax(99.99)).toBe(20); // 19.998 -> 20.00
    });

    test('should throw error for negative amount', () => {
        expect(() => calculateOrderTax(-10)).toThrow('Amount cannot be negative');
    });
});
