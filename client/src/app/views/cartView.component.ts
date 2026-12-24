import { Component } from "@angular/core";
import { Store } from "../services/store.service";

@Component({
  standalone: false,
  selector: "cart",
  templateUrl: "cartView.component.html",
  styleUrls: [ "cartView.component.css" ]
})
export class CartView {
  constructor(public store: Store) {

  }
}