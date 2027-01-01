import type { NextFunction, Request, RequestHandler, Response } from 'express';
import { ForbiddenError, UnauthorizedError } from '../errors/AppError.js';
import { hasPermission, type PermissionIdentifier } from '../permissions/permissions.js';

/**
 * Authorization middleware enforcing canonical permission identifiers.
 * Always evaluates granted permissions — never hardcoded role names.
 */
export function requirePermission(permission: PermissionIdentifier): RequestHandler {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.auth) {
      next(new UnauthorizedError('Authentication required.'));
      return;
    }
    if (!hasPermission(req.auth.admin.permissions, permission)) {
      next(new ForbiddenError('You do not have permission to perform this action.'));
      return;
    }
    next();
  };
}

export function requireAnyPermission(permissions: readonly PermissionIdentifier[]): RequestHandler {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.auth) {
      next(new UnauthorizedError('Authentication required.'));
      return;
    }
    const allowed = permissions.some((permission) =>
      hasPermission(req.auth?.admin.permissions, permission),
    );
    if (!allowed) {
      next(new ForbiddenError('You do not have permission to perform this action.'));
      return;
    }
    next();
  };
}
