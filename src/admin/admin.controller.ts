import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AdminService } from './admin.service';
import { DatabaseInfo } from './dto/admin.dto';
import { db_uri, setDbUri } from 'src/comman/db-uri.store';

@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) { }
  
  @Get('id/:id')
  async fetchAdminInfoUsingId(@Param('id') id: string) {
    const data = await this.adminService.getAdminUsingId(id);
    
    if (data == null) {
      return {
        message: data?.message || "User not found"
      }
    }
    // setDbUri(data.user.db_uri);
    // console.log(db_uri)
    return {
      message: 'Admin info fetched successfully',
      data,
    };
  }

  @Post()
  async fetchAdminDatabase(@Body() dto: DatabaseInfo) {
    const data = await this.adminService.getAdminDatabase(dto);

    if (data== null) {
      return {
        message: data?.message || "User not found"
      };
    }
    setDbUri(data.user.db_uri);

    console.log(db_uri)

    return {
      message: 'Admin info fetched successfully',
      data: data,
    };
  }

}
