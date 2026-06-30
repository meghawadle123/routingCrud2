import { Component, OnInit } from '@angular/core';
import { Iproduct } from 'src/app/models/product';
import { ProductService } from 'src/app/service/product.service';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent implements OnInit {

  productArr:Array<Iproduct>=[]
  constructor(private _productService:ProductService) { }

  ngOnInit(): void {
    this.fetchAllproduct();
  }

  fetchAllproduct(){
     this._productService.fetchAllProduct().subscribe({
      next:data=>{
        this.productArr=data;
      }
     })
  }
}
