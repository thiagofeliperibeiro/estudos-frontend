import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException
} from '@nestjs/common';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const apiKey = request.headers['x-api-key'];
    const expected = process.env.BFF_API_KEY || 'dev-key';

    if (apiKey !== expected) {
      throw new UnauthorizedException('API key invalida');
    }

    return true;
  }
}
