import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';
import { ProductosService } from './productos.service';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';

@ApiTags('productos')
@Controller('productos')
export class ProductosController {

  constructor(private readonly productosService: ProductosService) {}

  @Post()
  @ApiOperation({
    summary: 'Crear un producto',
  })
  @ApiResponse({
    status: 201,
    description: 'Producto creado correctamente',
  })
  create(@Body() dto: CreateProductoDto) {
    return this.productosService.create(dto);
  }

  @Get()
  @ApiOperation({
    summary: 'Listar productos',
  })
  findAll() {
    return this.productosService.findAll();
  }

  @Get('top10/:categoria_id')
  @ApiOperation({
    summary: 'Obtener top 10 productos',
  })
  findTop10(@Param('categoria_id') id: string) {
    return this.productosService.findTop10(+id);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Obtener un producto por ID',
  })
  findOne(@Param('id') id: string) {
    return this.productosService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Actualizar un producto',
  })
  update(
    @Param('id') id: string,
    @Body() dto: UpdateProductoDto,
  ) {
    return this.productosService.update(+id, dto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Eliminar un producto',
  })
  remove(@Param('id') id: string) {
    return this.productosService.remove(+id);
  }
}