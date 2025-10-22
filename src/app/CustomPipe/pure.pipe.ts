import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
    name: "addPureArray",
    standalone: true
})

export class pureFruits implements PipeTransform{

    transform(value: string[]){
        console.log("pure pipe called",value)
        return value
    }

}