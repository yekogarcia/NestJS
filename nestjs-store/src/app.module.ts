import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HttpModule, HttpService } from '@nestjs/axios';
import * as joi from 'joi';


import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { ProductsModule } from './products/products.module';
import { firstValueFrom } from 'rxjs';
import { AxiosResponse } from 'axios';
import { DatabaseModule } from './database/database.module';
import { environments } from 'enviroments';
import { PostsModule } from './posts/posts.module';
import config from '../config';




@Module({
  imports: [
    ConfigModule.forRoot({
      // envFilePath: '.env',
      envFilePath: environments[process.env.NODE_ENV ?? 'dev'] || '.env',
      load: [config],
      isGlobal: true,
      validationSchema: joi.object({
        API_KEY: joi.number().required(),
        DATABASE_NAME: joi.string().required(),
      }),
    }),
    HttpModule,
    UsersModule,
    ProductsModule,
    DatabaseModule,
    PostsModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    // {
    //   provide: 'API_KEY',
    //   useValue: APY_KEY,
    // },
    {
      provide: 'TASKS',
      useFactory: async (http: HttpService) => {
        const tasks: AxiosResponse = await firstValueFrom(
          http.get('https://jsonplaceholder.typicode.com/todos'),
        );
        return tasks.data;
      },
      inject: [HttpService],
    },
  ],
})
export class AppModule { }
