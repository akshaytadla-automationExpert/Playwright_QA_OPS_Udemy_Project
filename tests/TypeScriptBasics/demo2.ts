import { expect, type Locator, type Page } from '@playwright/test';

function addition(a: number, b: number): number {
    return a + b;
}

console.log(addition(3, 4));
console.log("-----------------");

let user: { name: string, age: number, location: string } = { name: "Bob", age: 34, location: "Hyderabad" };
user.location = "Pune";
console.log("-----------------");

class CartPage {
    page: Page;
    cartProducts: Locator;
    productsText: Locator;
    cart: Locator;
    orders: Locator;
    checkout: Locator;

    constructor(page: any) {
        this.page = page;
        this.cartProducts = page.locator("div li").first();
        this.productsText = page.locator(".card-body b");
        this.cart = page.locator("[routerlink*='cart']");
        this.orders = page.locator("button[routerlink*='myorders']");
        this.checkout = page.locator("text=Checkout");
    }

}

console.log("-----------------");