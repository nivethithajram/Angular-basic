import { CanDeactivateFn } from '@angular/router';

export const canExitGuard: CanDeactivateFn<any> = (component: any) => {
    console.log('canExitGuard called',component.isDirty);
  if(component.isDirty){
    return false;
  
  } else {
    return true;
  }
};