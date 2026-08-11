import { Controller, Get, Post, Patch, Param, Body } from '@nestjs/common'
import { OrdersService } from './orders.service'
import { CreateOrderDto } from './dto/create-order.dto'
import { ConfirmPaymentDto } from './dto/confirm-payment.dto'

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  create(@Body() dto: CreateOrderDto) {
    return this.ordersService.create(dto)
  }

  @Post('confirm')
  confirmPayment(@Body() dto: ConfirmPaymentDto) {
    return this.ordersService.confirmPayment(dto)
  }

  @Get()
  findAll() {
    return this.ordersService.findAll()
  }

  @Get('payments/all')
  findAllPayments() {
    return this.ordersService.findAllPayments()
  }

  @Get('customers/all')          // ← add this before :id
  getCustomers() {
    return this.ordersService.getCustomers()
  }

  @Get('user/:userId')
  findAllByUser(@Param('userId') userId: string) {
    return this.ordersService.findAllByUser(userId)
  }

  @Get(':id')                    // ← dynamic routes always last
  findOne(@Param('id') id: string) {
    return this.ordersService.findOne(id)
  }

  @Patch(':id/status')
  updateStatus(
    @Param('id') id: string,
    @Body('status') status: string,
  ) {
    return this.ordersService.updateStatus(id, status)
  }
}