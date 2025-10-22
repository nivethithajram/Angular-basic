import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
    name: "addImpureArray",
    standalone: true,
    pure: false
})

export class impureFruits implements PipeTransform{

    transform(value: string[]){
        console.log("impure pipe called",value)
        return value.join(',');
    }

}