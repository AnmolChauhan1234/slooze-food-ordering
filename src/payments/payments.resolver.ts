import { Resolver, Mutation, Args, Context } from '@nestjs/graphql'
import { PaymentsService } from './payments.service'
import { Roles } from '../common/roles.decorator'

@Resolver()
export class PaymentsResolver {
 constructor(private service: PaymentsService) {}

 @Roles('ADMIN')
 @Mutation(() => String)
 addPayment(
   @Args('type') type: string,
   @Args('details') details: string,
   @Context() ctx
 ) {
   return this.service.addPayment(ctx.user.id, type, details)
 }
}