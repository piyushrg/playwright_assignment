import { expect, Page, Locator } from "@playwright/test";
import { testdatadefine } from "../utils/testdata"

export class swagCheckout{

    readonly page: Page
    readonly productCount : string
    readonly checkout : Locator
    readonly remove : Locator

    constructor(page : Page){

        this.page = page
        this.productCount = "//span[@class='shopping_cart_badge']"
        this.checkout = this.page.getByRole('button', {name : "Checkout"})
        this.remove = this.page.getByRole('button',{name : "Remove"})
    }


    getpriceOncheckout(productName : string): Locator{

        const xpath = `//div[text()="${productName}"]//ancestor::div[@class='cart_item']//div[@class='cart_item_label']//div[@class='item_pricebar']/div`;
        return this.page.locator(xpath);
    }
    

    getproductnameOncheckout(productName : string) : Locator{

        const xpath = `//div[text()="${productName}"]//ancestor::div[@class='cart_item']//div[@class='cart_item_label']/a/div`;
        return this.page.locator(xpath);
    }

    async verifycheckout(){

        const checkoutname = await this.getproductnameOncheckout(testdatadefine.productname)
        await expect(checkoutname).toBeVisible()
    }

    async getcheckoutprice(): Promise <string> {

        const checkoutprice = await this.getpriceOncheckout(testdatadefine.productname)
        const ui_price = checkoutprice.innerText()
        return ui_price
    }

    async getproductcount(): Promise<string> {

       const count = await this.page.locator(this.productCount).innerText()
       return count
    }


    
}