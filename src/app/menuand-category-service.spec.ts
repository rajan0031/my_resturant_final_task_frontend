import { TestBed } from '@angular/core/testing';

import { MenuandCategoryService } from './menuand-category-service';

describe('MenuandCategoryService', () => {
  let service: MenuandCategoryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MenuandCategoryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
