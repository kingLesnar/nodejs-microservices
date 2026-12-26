import type { Request, Response, NextFunction } from "express";
import { AppError, verifyToken } from "shared";
import { getAllowedRoles, isPublicRoute } from "../rbac";

const IDENTITY_MIDDLEWARES = [
  "x-user-id",
  "x-user-role",
  "x-gateway-Secret",
] as const;

//trust any headers from clients -> No
// user can manipulate and send diff id and diff token : B2C : 3000/auth/me -H authorization : Bearer <laxman-token>
//-H x-user-id : jhon-user-id
function stripIdentityHeaders(req: Request) {
  for (const header of IDENTITY_MIDDLEWARES) {
    delete req.headers[header];
  }
}

// proves to auth service -> this req came through the gateway
function attachGatewaySecret(req: Request) {
  const secret = process.env.GATEWAY_SECRET;

  if (!secret) {
    throw new AppError(500, "Gateway secret is set/configured/missing");
  }
  req.headers["x-gateway-secret"] = secret;
}

function requestPath(req: Request) {
  const combined = `${req.baseUrl}${req.path}`;
  if (combined.length > 1 && combined.endsWith("/")) {
    return combined.slice(0, 1);
  }
  return combined || "/";
}

function attachUserHeaders(req: Request, userId: string, role: string) {
  req.headers["x-user-id"] = userId;
  req.headers["x-user-role"] = role;
}

// main Middlewares
// run on every /Auth requests before the proxy forward to auth service
export function gatewayAuth(req: Request, _res: Response, next: NextFunction) {
  try {
    // removing the identity headers

    stripIdentityHeaders(req);
    attachGatewaySecret(req);

    const path = requestPath(req);

    //checking whether the path is public if yes then bypass

    if (isPublicRoute(req.method, path)) {
      return next();
    }

    const authHeader = req.header("authorization");

    if (!authHeader?.startsWith("Bearer ")) {
      throw new AppError(400, "Missing Auth Token");
    }
    const token = authHeader.slice("Bearer ".length).trim();
    const payload = verifyToken(token);

    // RBAC -> checks if this role allowed on this method + path

    const allowedRoles = getAllowedRoles(req.method, path);

    if (!allowedRoles) {
      throw new AppError(404, "Route not found");
    }

    // forbidden
    // /task/delete -> only admin can access / user cannot
    if (!allowedRoles.includes(payload.role)) {
      throw new AppError(
        403,
        "forbidden, you do have the access to this route",
      );
    }

    console.log(allowedRoles, "  allowedRolesallowedRolesallowedRoles");
    attachUserHeaders(req, payload.userId, payload.role);
    next();
  } catch (error) {
    if (error instanceof AppError) {
      return next(error);
    }
    // if for any reason  jwt.verify fails then it will return this error
    return next(new AppError(401, "invalid or expired Token"));
  }
}
