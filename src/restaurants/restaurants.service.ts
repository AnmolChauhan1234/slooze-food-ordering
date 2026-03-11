import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class RestaurantsService {
 constructor(private prisma: PrismaService) {}

 findAll(user) {
   return this.prisma.restaurant.findMany({
     where: {
       country: user.country
     },
     include: { menu: true }
   })
 }
}