import { expect, Page, Locator } from "@playwright/test";
import { testdatadefine } from "../utils/testdata"

export class swagProduct{

    readonly page : Page
    readonly checkout : string

    constructor(page: Page){

        this.page = page
        this.checkout = "//a[@class='shopping_cart_link']"
    }

    getAddToCartButton(productName : string): Locator{

        const xpath = `//div[text()="${productName}"]//ancestor::div[@class="inventory_item_description"]//div[@class="pricebar"]/button`;
        return this.page.locator(xpath);
    }

    getPrice(productName : string) : Locator{

        const xpath = `//div[text()="${productName}"]//ancestor::div[@class="inventory_item_description"]//div[@class="pricebar"]/div`;
        return this.page.locator(xpath);
    }

    async selectProduct() : Promise<string>{

        const price = await this.getPrice(testdatadefine.productname)
        const ui_price = await price.innerText()
        console.log(ui_price)

        const addtocart = await this.getAddToCartButton(testdatadefine.productname)
        await addtocart.click() 
        
        return ui_price
    }

    async checkoutProduct(){

        await this.page.locator(this.checkout).click()
    }



}   