import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { ParkingModule } from './parking/parking.module';

@Module({
  imports: [PrismaModule, ParkingModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
