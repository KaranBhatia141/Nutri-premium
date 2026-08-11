import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { verifyToken , createClerkClient } from '@clerk/backend';
import type { AuthenticatedRequest } from '../../users/users.controller';


@Injectable()
export class ClerkAuthGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const authHeader = request.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      throw new UnauthorizedException('Missing Bearer token');
    }
    const token = authHeader.slice(7);
    try {
      const payload = await verifyToken(token, {
        secretKey: process.env.CLERK_SECRET_KEY,
      });
      // console.log('secretKey', process.env.CLERK_SECRET_KEY);
      // console.log('token', token);
      
      request.clerkUserId = payload.sub;
      const clerkClient = createClerkClient({
        secretKey: process.env.CLERK_SECRET_KEY,
      });
      const user = await clerkClient.users.getUser(payload.sub);
      request.username = user.username ?? null;
      request.email = user.emailAddresses[0].emailAddress ?? null;
      return true;
    } catch (error) {
      // console.error('Invalid token', error);
      throw new UnauthorizedException('Invalid token');
    }
  }
}
