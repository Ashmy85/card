import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Apiservice } from '../apiservice';

@Component({
  selector: 'app-singlelistview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './singlelistview.html',
  styleUrl: './singlelistview.css'
})
export class Singlelistview implements OnInit {

  product: any;

  private route = inject(ActivatedRoute);
  private api = inject(Apiservice);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.api.getProductById(+id).subscribe((res: any) => {
        this.product = res;
        console.log(this.product); // correct
      });
    }
  }
}

