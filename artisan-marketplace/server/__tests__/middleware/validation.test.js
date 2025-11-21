import { validateEmail, validatePassword, validateName } from '../../middleware/validations.js';

describe('Validation Functions', () => {
  describe('validateEmail', () => {
    it('should validate correct email addresses', () => {
      const validEmails = [
        'test@example.com',
        'user.name@domain.co.uk',
        'user+tag@example.com',
        'user123@test-domain.com',
      ];

      validEmails.forEach(email => {
        expect(validateEmail(email)).toBe(true);
      });
    });

    it('should reject invalid email addresses', () => {
      const invalidEmails = [
        'invalid.email',
        '@example.com',
        'user@',
        'user @example.com',
        'user@domain',
        '',
        null,
        undefined,
      ];

      invalidEmails.forEach(email => {
        expect(validateEmail(email)).toBe(false);
      });
    });

    it('should reject emails with multiple @ symbols', () => {
      expect(validateEmail('user@@example.com')).toBe(false);
      expect(validateEmail('user@domain@example.com')).toBe(false);
    });
  });

  describe('validatePassword', () => {
    it('should validate passwords with 6 or more characters', () => {
      const validPasswords = [
        'password',
        '123456',
        'Pass@123',
        'a'.repeat(100),
      ];

      validPasswords.forEach(password => {
        expect(validatePassword(password)).toBe(true);
      });
    });

    it('should reject passwords with less than 6 characters', () => {
      const invalidPasswords = [
        'pass',
        '12345',
        'a',
        '',
      ];

      invalidPasswords.forEach(password => {
        expect(validatePassword(password)).toBe(false);
      });
    });

    it('should reject null or undefined passwords', () => {
      expect(validatePassword(null)).toBe(false);
      expect(validatePassword(undefined)).toBe(false);
    });

    it('should accept passwords with special characters', () => {
      expect(validatePassword('P@ssw0rd!')).toBe(true);
      expect(validatePassword('$pec!al#Ch@rs')).toBe(true);
    });
  });

  describe('validateName', () => {
    it('should validate names with 2 or more characters', () => {
      const validNames = [
        'John Doe',
        'Al',
        'Mary-Jane',
        "O'Brien",
        'José García',
      ];

      validNames.forEach(name => {
        expect(validateName(name)).toBe(true);
      });
    });

    it('should reject names with less than 2 characters', () => {
      const invalidNames = [
        'A',
        '',
        ' ',
      ];

      invalidNames.forEach(name => {
        expect(validateName(name)).toBe(false);
      });
    });

    it('should reject null or undefined names', () => {
      expect(validateName(null)).toBe(false);
      expect(validateName(undefined)).toBe(false);
    });

    it('should trim whitespace before validation', () => {
      expect(validateName('  John  ')).toBe(true);
      expect(validateName('  A  ')).toBe(false);
    });

    it('should reject names with only whitespace', () => {
      expect(validateName('   ')).toBe(false);
      expect(validateName('\t\n')).toBe(false);
    });
  });
});