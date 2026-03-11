import { Resolver, Query, Context } from '@nestjs/graphql'
import { RestaurantsService } from './restaurants.service'

@Resolver()
export class RestaurantsResolver {
 constructor(private service: RestaurantsService) {}

 @Query(() => [String])
 restaurants(@Context() ctx) {
   return this.service.findAll(ctx.user)
 }
}