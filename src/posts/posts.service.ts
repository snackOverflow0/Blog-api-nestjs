import { Injectable } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class PostsService {
  constructor(
    private prisma: PrismaService
  ) {}

  create(
    dto: CreatePostDto,
    userId: number
  ) {
    return this.prisma.post.create({
      data: {
        ...dto,
        userId
      }
    })
  }

  findAll() {
    return this.prisma.post.findMany({
      include: {
        user: true
      }
    })
  }

  findOne(id: number) {
    return this.prisma.post.findUnique({
      where: { id },

      include: {
        user: true
      }
    })
  }

  async update(
    id: number,
    dto: UpdatePostDto,
    userId: number
  ) {
    const post =
      await this.prisma.post.findUnique({
        where: { id },
      })

    if (!post) {
      throw new Error('Post not found')
    }

    if (post.userId !== userId) {
      throw new Error('Unauthorized')
    }

    return this.prisma.post.update({
      where: { id },
      data: dto
    })
  }

  async remove(
    id: number,
    userId: number
  ) {
    const post =
      await this.prisma.post.findUnique({
        where: { id },
      })

    if (!post) {
      throw new Error('Post not found')
    }

    if (post.userId !== userId) {
      throw new Error('Unauthorized')
    }

    return this.prisma.post.delete({
      where: { id }
    })
  }
}
