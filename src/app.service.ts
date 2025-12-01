import { Injectable } from '@nestjs/common';


@Injectable()
export class AppService {
getHello(): string {
return 'motoR+ API up and running';
}
}