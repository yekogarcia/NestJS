import { Inject, Injectable } from '@nestjs/common';
import { ConfigService, ConfigType } from '@nestjs/config';
import config from 'config';
import { Client } from 'pg';

@Injectable()
export class AppService {
  constructor(
    private configService: ConfigService,
    @Inject('TASKS') private tasks: any[],
    @Inject(config.KEY) private configServiceNew: ConfigType<typeof config>,
    @Inject('API_KEY') private apiKey: string,
    @Inject('PG') private pg: Client

  ) {
    console.log('AppService : apiKey: ' + apiKey);
  }
  getHello(): string {
    return (
      'Hello World! ' +
      this.apiKey +
      ' ' +
      this.configService.get('API_KEY') +
      ' ' +
      this.configServiceNew.database.name
    );
  }

  getTasks() {
    return new Promise((resolve, reject) => {
      this.pg.query('SELECT NOW()', (err, res) => {
        if (err) {
          reject(err);
          console.error('Error executing query', err.stack);
        } else {
          resolve(res.rows);
          console.log('Database connection successful:', res.rows);
        }
      });
    })
  }

}
