import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { ClerkAuthGuard } from './clerk-auth/clerk-auth.guard';

@Module({
  controllers: [AuthController],
  providers: [AuthService, ClerkAuthGuard],
  exports: [ClerkAuthGuard],
})
export class AuthModule {}
