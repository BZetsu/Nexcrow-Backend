import { Transform } from 'class-transformer';
import { BadRequestException } from '@nestjs/common';
import { ValidationOptions, ValidationArguments } from 'class-validator';
import { registerDecorator } from 'class-validator';
import { promisify } from 'util';
import disposableDomains from 'disposable-email-domains';
import dns from 'dns';

export function ConvertToInt() {
  return Transform(({ value }) => {
    const intValue = parseInt(value, 10);
    if (isNaN(intValue)) {
      throw new BadRequestException(`Validation failed. "${value}" is not an integer.`);
    }
    return intValue;
  });
}

export function isValidBigInt() {
  return Transform(({ value }) => {
    try {
      const bigIntValue = BigInt(value);
      return bigIntValue.toString();
    } catch (e: unknown) {
      throw new BadRequestException(`Validation failed. "${value}" is not an integer.`);
    }
  });
}

export function ToLowerCase() {
  return Transform(({ value }) => {
    if (typeof value !== 'string')
      throw new BadRequestException('Validation failed. "${value}" is not a string.');
    const lowerCaseValue = value.toLowerCase();
    return lowerCaseValue;
  });
}

export function Trim() {
  return Transform(({ value }) => (typeof value === 'string' ? value.trim() : value));
}

export function IsValidEmail(validationOptions?: ValidationOptions) {
  const resolveMxAsync = promisify(dns.resolveMx);
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'isValidEmail',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        async validate(email: any, args: ValidationArguments) {
          if (typeof email !== 'string') return false;

          const domain = email.split('@')[1];
          if (!domain) return false;

          // Check if the domain is disposable
          if (disposableDomains.includes(domain)) {
            return false;
          }

          // Check MX records for the domain
          try {
            const addresses = await resolveMxAsync(domain);
            return addresses.length > 0;
          } catch (err) {
            return false;
          }
        },
        defaultMessage(args: ValidationArguments) {
          return 'Invalid email address. Either the domain is disposable or has no valid DNS records.';
        },
      },
    });
  };
}
