import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-estropadak-honi-buruz',
    templateUrl: './estropadak-honi-buruz.component.html',
    styleUrls: ['./estropadak-honi-buruz.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class EstropadakHoniBuruzComponent implements OnInit {
  year: number;

  constructor() { }

  ngOnInit() {
    this.year = 2017;
  }

}
