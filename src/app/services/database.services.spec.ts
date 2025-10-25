import { TestBed } from '@angular/core/testing';

import { DatabaseServices } from './database.services';

describe('DatabaseServices', () => {
  let service: DatabaseServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DatabaseServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
