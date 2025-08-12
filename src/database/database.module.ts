import { Global, Module } from '@nestjs/common';

const APY_KEY_PROD = '1233456';
const APY_KEY = '123';

@Global()
@Module({
  providers: [
    {
      provide: 'API_KEY',
      useValue: process.env.NODE_ENV === 'prod' ? APY_KEY_PROD : APY_KEY,
    },
  ],
  exports: ['API_KEY'],
})
export class DatabaseModule {}
