import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { JwtAuthGuard } from '../auth/jwt/jwt.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { GetUser } from '../auth/decorators/get-user.decorator';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('products')
export class ProductsController {
  constructor(private productsService: ProductsService) {}

  // 🔥 Solo ADMIN puede crear
  @Post()
  @Roles('ADMIN')
  create(
    @GetUser('tenantId') tenantId: string,
    @Body() body: CreateProductDto,
  ) {
    return this.productsService.create(tenantId, body);
  }

  // 🔥 ADMIN y EMPLOYEE pueden ver
  @Get()
  @Roles('ADMIN', 'EMPLOYEE')
  findAll(@GetUser('tenantId') tenantId: string) {
    return this.productsService.findAll(tenantId);
  }

  @Get(':id')
  @Roles('ADMIN', 'EMPLOYEE')
  findOne(@GetUser('tenantId') tenantId: string, @Param('id') id: string) {
    return this.productsService.findOne(tenantId, id);
  }

  // 🔥 Solo ADMIN puede modificar
  @Put(':id')
  @Roles('ADMIN')
  update(
    @GetUser('tenantId') tenantId: string,
    @Param('id') id: string,
    @Body() body: UpdateProductDto,
  ) {
    return this.productsService.update(tenantId, id, body);
  }

  // 🔥 Solo ADMIN puede eliminar
  @Delete(':id')
  @Roles('ADMIN')
  remove(@GetUser('tenantId') tenantId: string, @Param('id') id: string) {
    return this.productsService.remove(tenantId, id);
  }
}
