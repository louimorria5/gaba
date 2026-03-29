import { UnprocessableEntityException, ValidationError } from '@nestjs/common';

export function validationExceptionFactory(errors: ValidationError[]) {
    const result: Record<string, string> = {};

    errors.forEach((error) => {
        if (error.constraints) {
            result[error.property] = Object.values(error.constraints)[0];
        }
    });

    return new UnprocessableEntityException({
        status_code: 422,
        message: result,
    });
}
