import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Iproduct } from 'src/app/models/product';
import { ProductService } from 'src/app/service/product.service';
import { GetconfirmComponent } from '../../getconfirm/getconfirm.component';
import { MatsnackbarService } from 'src/app/service/matsnackbar.service';

@Component({
  selector: 'app-single-product',
  templateUrl: './single-product.component.html',
  styleUrls: ['./single-product.component.scss']
})
export class SingleProductComponent implements OnInit {

  ProductId!: string;
  productObj!: Iproduct;

  constructor(private _productService: ProductService,
    private _route: ActivatedRoute,
    private _matdialog: MatDialog,
    private _matsnackbar: MatsnackbarService,
    private _router: Router
  ) { }

  ngOnInit(): void {
    this.FectProductObj();
  }

  FectProductObj() {
    this._route.params.subscribe(data => {
        this.ProductId = data['pid']!
        if (this.ProductId) {
          this._productService.fetchProductByid(this.ProductId).subscribe({
            next: data => {
              this.productObj = data;
            }
          })
      }
    })

  }

  onremove() {
    let config = new MatDialogConfig();
    config.width = '450px';
    config.disableClose = true;
    config.data = 'Are You sure ?You want to remove it!!!'
    let confirm = this._matdialog.open(GetconfirmComponent, config);
    confirm.afterClosed().subscribe({
      next: data => {
        if (data) {
          this._productService.OnRemove(this.ProductId).subscribe({
            next: data => {
              this._matsnackbar.Opensnckabr(data.msg);
              this._router.navigate(['products'])
            },
            error: err => {
              this._matsnackbar.Opensnckabr(err.msg);
            }
          })
        }
      }
    })
  }


 

}
