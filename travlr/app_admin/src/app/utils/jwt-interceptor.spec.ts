import { TestBed } from '@angular/core/testing';
import { HttpInterceptorFn } from '@angular/common/http';
import { AuthenticationService } from '../services/authentication';
import { JwtInterceptor } from './jwt-interceptor';

describe('JwtInterceptor', () => {

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        JwtInterceptor,
        {
          provide: AuthenticationService,
          useValue: {
            isLoggedIn: () => false,
            getToken: () => ''
          }
        }
      ]
    });
  });

  it('should be created', () => {
    const interceptor = TestBed.inject(JwtInterceptor);
    expect(interceptor).toBeTruthy();
  });
});
