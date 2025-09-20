import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { User } from './users/entities/user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { JwtService } from '@nestjs/jwt';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '1234',
      database: 'typeorm_db',
      entities: [User], // ✅ include all your entities
      synchronize: false, // ✅ set to false when using migrations
    }),
    UsersModule,
    AuthModule],
  controllers: [AppController],
  providers: [AppService, JwtService],
})
export class AppModule { }
