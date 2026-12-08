/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from './dtos/create-user.dto';
import { Profile } from 'src/profile/profile.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,

    @InjectRepository(Profile)
    private profileRepository: Repository<Profile>,
  ) { }

  public async createUser(userData: CreateUserDto) {
    // Validate the incoming user data if a user with the same email already exists
    const user = await this.userRepository.findOne({
      where: {
        email: userData.email,
      },
    });
    if (user) {
      return { message: 'User with this email already exists' };
    }
    try {
      // create a profile for the user if profile data is provided
      userData.profile = userData.profile ?? {};

      // crate User Object and save it to the database
      const newUser = this.userRepository.create({...userData});
      return await this.userRepository.save(newUser);
    } catch (error) {
      console.error('Error creating user:', error);
      throw new Error('Failed to create user');
    };
  }

  getAllUsers() {
    return this.userRepository.find();
  }

  getUserById() {
    // return this.userRepository.findOneBy({ id });
  }
}
