import { Injectable } from '@angular/core';
import { Iproduct, Iresproduct } from '../models/product';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
 products:Array<Iproduct> = [
  {
    productName: 'Laptop',
    pid:'101',
    pstatus: 'In Progress',
    canReturn: 1
  },
  {
    productName: 'Mobile',
    pid: '102',
    pstatus: 'Dispatched',
    canReturn: 1
  },
  {
    productName: 'Headphones',
    pid: '103',
    pstatus: 'Delivered',
    canReturn: 0
  }
];
  constructor() { }


  fetchAllProduct():Observable<Array<Iproduct>>{
       return of(this.products)
  }

  fetchProductByid(id:string):Observable<Iproduct>{
    let productObj=this.products.find(t=>t.pid===id)!;
    return of(productObj)
  }

  OnRemove(id:string):Observable<Iresproduct>{
    let getindex=this.products.findIndex(t=>t.pid===id);
    let removeItem=this.products.splice(getindex,1);
    return of({
      msg:'the data is removed Succesfully',
      data:removeItem[0]
    })
  }

  CreateProduct(product:Iproduct):Observable<Iresproduct>{
     this.products.push(product);
     return of({
      msg:'The product is Added Succesfully',
      data:product
     })
  }

  onUpdate(product:Iproduct):Observable<Iresproduct>{
    let getindex=this.products.findIndex(t=>t.pid===product.pid);
    this.products[getindex]=product;
    return of({
      msg:`The product with id ${product.pid} is Updated succesfully!!`,
      data:product
    })
  }
}
