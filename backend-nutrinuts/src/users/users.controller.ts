import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { ClerkAuthGuard } from 'src/auth/clerk-auth/clerk-auth.guard';
import { UsersService } from './users.service';


export interface AuthenticatedRequest extends Request {
 clerkUserId: string;
 email: string | null;
 username: string | null;
}

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}
    @UseGuards(ClerkAuthGuard)
    @Get('me')
    getMe(@Req() req: AuthenticatedRequest) {
        return this.usersService.findOrCreateByClerkUserId(req.clerkUserId, {email: req.email, username: req.username});
    }   
}
