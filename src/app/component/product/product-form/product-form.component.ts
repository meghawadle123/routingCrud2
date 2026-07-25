import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Iproduct } from 'src/app/models/product';
import { MatsnackbarService } from 'src/app/service/matsnackbar.service';
import { ProductService } from 'src/app/service/product.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {

  productObj!:Iproduct;
  productId!:string;
  productForm!:FormGroup
  IsinEditMode:boolean=false;
  constructor(private _productService:ProductService,
    private _router:Router,
    private _matsnackbar:MatsnackbarService,
    private _routes:ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.createForm();
    this.onEdit();
  }

  createForm(){
    this.productForm=new FormGroup({
      productName:new FormControl(null,[Validators.required]),
     pstatus:new FormControl('In Progress',[Validators.required]),
      canReturn:new FormControl(1,[Validators.required]),

    })
  }

  onAddproduct(){
    if(this.productForm.invalid){
      this.productForm.markAllAsTouched();
    }else{
      let productObj:Iproduct={
        ...this.productForm.value,
        pid:Date.now().toString()
      }
      this._productService.CreateProduct(productObj).subscribe({
        next:data=>{
           this._matsnackbar.Opensnckabr(data.msg);
           this.productForm.reset();
           this._router.navigate(['products'])
        }
      })
    }

  }

  onEdit(){
   this.productId= this._routes.snapshot.paramMap.get('pid')!
   if(this.productId){
    this._productService.fetchProductByid(this.productId).subscribe({
      next:data=>{
        this.IsinEditMode=true;
        this.productObj=data;
        this.productForm.patchValue(this.productObj);
      }
    })
   }
  }

  onUpdate(){
    if(this.productForm.invalid){
      this.productForm.markAllAsTouched()
    }else{
      let updatedObj:Iproduct={
      ...this.productForm.getRawValue(),
    pid:this.productId
    }
      this._productService.onUpdate(updatedObj).subscribe({
        next:data=>{
          this._matsnackbar.Opensnckabr(data.msg);
          this._router.navigate(['products'])
        }
      })
    }
  }

  Deactive(){
    if(this.productForm.dirty && this.IsinEditMode){
      let getconfirmvlaue=confirm(`Are You sure?you want to descards the changes`);
      return getconfirmvlaue;
    }
    return true;
  }
}
