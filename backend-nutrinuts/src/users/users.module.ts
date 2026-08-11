import { Get, Module, Req, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { AuthModule } from 'src/auth/auth.module';
import { ClerkAuthGuard } from 'src/auth/clerk-auth/clerk-auth.guard';
import { User } from '@clerk/backend';

@Module({
  providers: [UsersService],
  controllers: [UsersController],
  imports: [AuthModule]
})
export class UsersModule {}
