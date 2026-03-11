import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class PaymentsService {
 constructor(private prisma: PrismaService) {}

 addPayment(userId: string, type: string, details: string) {
   return this.prisma.paymentMethod.create({
     data: { userId, type, details }
   })
 }
}