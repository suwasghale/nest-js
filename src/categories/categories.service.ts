import { Injectable } from '@nestjs/common';

@Injectable()
export class CategoriesService {
  getCategories(): string {
    return 'Category List';
  }
}
