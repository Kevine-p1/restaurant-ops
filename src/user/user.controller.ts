import { Controller, Get, Post,Patch,Delete, Param } from '@nestjs/common';
import {UserService} from './user.service';
import {ApiOperation, ApiTags,ApiResponse} from '@nestjs/swagger';

@ApiTags('users')
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}
@ApiOperation({ summary: 'Create user' })
@ApiResponse({ status: 201, description: 'The user has been successfully created.' })
@ApiResponse({ status: 403, description: 'Forbidden.' })
  @Post()
  createUser() {
    return this.userService.create();
  }

  @Get()
  getUsers() {
    return this.userService.findAll();
  }

  @Get(':id')
  getUserById(@Param('id') id: string) {
    return this.userService.findOne(id);
  }

@ApiOperation({ summary: 'Update user' })
@ApiResponse({ status: 200, description: 'The user has been successfully updated.' })
@ApiResponse({ status: 403, description: 'Forbidden.' })
  @Patch(':id')
  updateUser(@Param('id') id: string) {
    return this.userService.update(id);
  }
@ApiOperation({ summary: 'Delete user' })
@ApiResponse({ status: 200, description: 'The user has been successfully deleted.' })
@ApiResponse({ status: 403, description: 'Forbidden.' })

  @Delete(':id')
  deleteUser(@Param('id') id: string) {
    return this.userService.delete(id);
  }
}

