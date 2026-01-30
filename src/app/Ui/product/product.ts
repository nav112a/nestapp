import { Component } from '@angular/core';
import { Apiservice } from '../../apiservice';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product',
  imports: [RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  products:any[] = [];
  constructor(private apiservice:Apiservice) {}
  ngOnInit(){
    this.apiservice.getproducts().subscribe((data:any)=>{
      this.products=data;
      console.log(this.products);
    });
  // cards=Array(6);
  // title = 'apple';
  // text = 'beautiful phone';
  //cards=[
    //{ name:'iphone' ,
      //image:'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSuP8i8Uvb59diK0p5AlNB11ygs2VMip_MA24EjCvmPGAiup-Q_T91T9-V41kGjaYZ29iP8j323jyJbRahNJ6yfnGNBf5EjSB_6t60E54iEIgXg2LsSvPnWI3Q',
      //description:'jhhjhjjhjj'
    //},
     //{ name:'phone' ,
      //image:'https://m.media-amazon.com/images/I/71AXSIdO4oL.jpg',
      // description:'jhhjhjjhjj'
    //}
 // ];
}
}


