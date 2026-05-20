import { Injectable } from '@nestjs/common';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class CommentsService {
  constructor(
    private prisma: PrismaService
  ) {}

  create(
    dto: CreateCommentDto,
    userId: number
  ) {
    return this.prisma.comment.create({
      data: {
        content: dto.content,
        postId: dto.postId,
        userId
      }
    })
  }

  findAll() {
    return this.prisma.comment.findMany({
      include: {
        user: true,
        post: true,
      }
    })
  }

  findByPost(
    postId: number
  ) {
    return this.prisma.comment.findMany({
      where: { postId },

      include: {
        user: true
      }
    })
  }
}
