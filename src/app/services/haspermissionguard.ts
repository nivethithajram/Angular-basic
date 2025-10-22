import { CanActivateChildFn, Router } from "@angular/router"
import { AuthService } from "./auth.service";
import { inject } from "@angular/core";

export const hasPermissionGuard : CanActivateChildFn =() =>{
    const authservice = inject(AuthService);
    const router = inject(Router);
    if(authservice.hasPermission()){
        return true;
    } else {
        // Redirect to the login page or show an error message
        router.navigate(['/login']);
        return false;
    }

}
    