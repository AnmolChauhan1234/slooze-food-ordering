import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class OrdersService {
 constructor(private prisma: PrismaService) {}

 async createOrder(userId: string, items: string[]) {
   return this.prisma.order.create({
     data: {
       userId,
       status: "PENDING",
       items: {
         create: items.map(id => ({ menuItemId: id }))
       }
     }
   })
 }

 async cancelOrder(orderId: string) {
   return this.prisma.order.update({
     where: { id: orderId },
     data: { status: "CANCELLED" }
   })
 }
}