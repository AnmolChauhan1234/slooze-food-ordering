import { Resolver, Mutation, Args, Context } from '@nestjs/graphql'
import { OrdersService } from './orders.service'
import { Roles } from '../common/roles.decorator'

@Resolver()
export class OrdersResolver {
 constructor(private service: OrdersService) {}

 @Mutation(() => String)
 createOrder(@Args('items') items: string[], @Context() ctx) {
   return this.service.createOrder(ctx.user.id, items)
 }

 @Roles('ADMIN', 'MANAGER')
 @Mutation(() => String)
 cancelOrder(@Args('orderId') orderId: string) {
   return this.service.cancelOrder(orderId)
 }
}