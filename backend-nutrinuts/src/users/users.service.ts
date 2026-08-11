import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UsersService {
    constructor(private readonly prisma: PrismaService) {}
    findOrCreateByClerkUserId(clerkUserId: string ,data:{email: string | null, username: string | null  } ) {
        return this.prisma.user.upsert
        ({
            where: { clerkUserId },
            update:  data ,
            create: { clerkUserId , ...data},
        });
    }

}
