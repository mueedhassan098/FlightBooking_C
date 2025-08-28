import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthServiceService } from './auth/auth-service.service';


export const authGuard: CanActivateFn = (route, state) => {

  const authService = inject(AuthServiceService);
  const router = inject(Router);

  if (!authService.currentUser?.email) {
    router.navigate(['/register-passenger',{requestUrl: state.url}]);
    return false;
  }
  return true;
};
