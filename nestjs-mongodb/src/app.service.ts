import { Inject, Injectable } from '@nestjs/common';
import { ConfigService, ConfigType } from '@nestjs/config';
import config from 'src/config';
import { Db } from 'mongodb';

@Injectable()
export class AppService {
  constructor(
    private configService: ConfigService,
    @Inject('TASKS') private tasks: any[],
    @Inject('MONGO') private db: Db,
    @Inject(config.KEY) private configServiceNew: ConfigType<typeof config>,
    @Inject('API_KEY') private apiKey: string,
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
    const tasksCollection = this.db.collection('tasks');
    const tasks = tasksCollection.find().toArray();
    return tasks;
  }
}
