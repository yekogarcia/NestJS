import { Global, Module } from '@nestjs/common';
import { Client } from 'pg';
import { ConfigType } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import config from '../../config';

const APY_KEY_PROD = '1233456';
const APY_KEY = '123';


// const client = new Client({
//   user: 'postgres',
//   host: 'localhost',
//   database: 'mydb',
//   password: 'postgres',
//   port: 5432,
// })

// client.connect()


@Global()
@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      useFactory: (configService: ConfigType<typeof config>) => {
        const { user, db, password, host, port } = configService.postgres;
        return {
          type: 'postgres',
          host,
          port: Number(port),
          username: user,
          password,
          database: db,
          autoLoadEntities: true,
          synchronize: false,
        };
      },
      inject: [config.KEY],
    })
  ],
  providers: [
    {
      provide: 'API_KEY',
      useValue: process.env.NODE_ENV === 'prod' ? APY_KEY_PROD : APY_KEY,
    },
    {
      provide: 'PG',
      useFactory: (configService: ConfigType<typeof config>) => {
        const { user, db, password, host, port } = configService.postgres;
        const client = new Client({
          user,
          host,
          database: db,
          password,
          port,
        })
        client.connect()
        return client;

      },
      inject: [config.KEY],
    },
    // {
    //   provide: 'PG',
    //   useValue: client,
    // },
  ],
  exports: ['API_KEY', 'PG', TypeOrmModule],
})
export class DatabaseModule { }
