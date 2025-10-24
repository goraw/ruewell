// ===== src/modules/notifications/notifications.controller.ts =====
import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { NotificationsService } from './notifications.service';

@UseGuards(JwtAuthGuard)
@Controller('notifications')
export class NotificationsController {
  constructor(private readonly svc: NotificationsService) {}

  @Post()
  send(@Body() body: { user_id: string; type: string; payload?: any }) {
    return this.svc.send(body.user_id, body.type, body.payload);
  }

  @Get('user/:user_id')
  list(@Param('user_id') user_id: string) { return this.svc.list(user_id); }

  @Patch(':id/read')
  read(@Param('id') id: string) { return this.svc.markRead(id); }
}
