import { BadRequestException, ForbiddenException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Client } from 'pg';

import { User } from '../entities/user.entity';
import { CreateUserDto, UpdateUserDto } from '../dtos/user.dto';
import { Order } from '../entities/order.entity';
import { ProductsService } from '../../products/services/products.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  constructor(
    // private ProductsService: ProductsService,
    // private configService: ConfigService,
    // @Inject('PG') private pg: Client,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) { }


  async findAll() {
    return await this.usersRepository.find();
  }

  async findUserById(id: number) {
    const user = await this.findOne(id);
    if (user.id === id) {
      throw new ForbiddenException(`You are not allowed to access this user id #${id}`);
    }
    return user;
  }

  async findOne(id: number) {
    const user = await this.usersRepository.findOne({
      where: { id },
      relations: ['profile'],
    });
    if (!user) {
      throw new NotFoundException(`User #${id} not found`);
    }
    return user;
  }

  async getProfileByUserId(id: number) {
    const user = await this.findOne(id)
    return user.profile
  }

  async create(data: CreateUserDto) {
    try {
      const newUser = await this.usersRepository.save(data);
      return newUser;
    } catch (error) {
      throw new BadRequestException(`Error creating user: ${error.message}`);
    }
  }

  async update(id: number, changes: UpdateUserDto) {
    try {
      const user = await this.findOne(id);
      const updatedUser = this.usersRepository.merge(user, changes);
      const saveUser = await this.usersRepository.save(updatedUser);
      return saveUser;
    } catch (error) {
      throw new BadRequestException(`Error updating user: ${error.message}`);
    }
  }

  async remove(id: number) {
    try {
      await this.usersRepository.delete(id);
      return { message: `User #${id} deleted` };

    } catch (error) {
      throw new BadRequestException(`Error deleting user: ${error.message}`);
    }
  }

  async getOrdersByUsers(id: number) {
    // const user = this.findOne(id);
    // return {
    //   date: new Date(),
    //   user,
    //   products: await this.ProductsService.findAll(),
    // };
  }

  getNow() {
    // return new Promise((resolve, reject) => {
    //   this.pg.query('SELECT NOW()', (err, res) => {
    //     if (err) {
    //       console.error('Error executing query', err.stack);
    //       reject(err);
    //     }
    //     console.log('Database connection successful:', res.rows);
    //     resolve(res.rows);
    //   });
    // })
  }
}
