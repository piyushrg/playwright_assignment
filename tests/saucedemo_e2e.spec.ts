import { swaglogin } from "../pages/swagLogin";
import { swagProduct } from "../pages/swagProdcut";
import { swagCheckout } from "../pages/swagCheckout";
import { test,expect,Page } from "@playwright/test";

test.describe("swag lab login and checkout", () =>{

    let obj_swaplogin : swaglogin
    let obj_swagproduct : swagProduct
    let obj_swagcheckout : swagCheckout


    test("e2e", async({page}) =>{

        obj_swaplogin = new swaglogin(page)
        obj_swagproduct = new swagProduct(page)
        obj_swagcheckout = new swagCheckout(page)
        
        //login page
        await page.goto("https://www.saucedemo.com/")
        await expect(page).toHaveTitle("Swag Labs")
        //product page
        await obj_swaplogin.getuidata()
        await obj_swaplogin.enterCreds()
        const act_productprice = await obj_swagproduct.selectProduct()
        await obj_swagproduct.checkoutProduct()
        //checkout page
        const couunt = await obj_swagcheckout.getproductcount()
        await obj_swagcheckout.verifycheckout()
        const act_checkoutpageprice = await obj_swagcheckout.getcheckoutprice()
        expect(act_productprice).toBe(act_checkoutpageprice)
        //checkout your information page


    })
})