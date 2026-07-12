import {expect, Page, Locator} from '@playwright/test'
import { testdatadefine } from "../utils/testdata"

export class swaglogin{

    readonly page : Page
    readonly username : Locator
    readonly password : Locator
    readonly login : Locator
    readonly acceptedUsername : string
    readonly acceptedPassword : string 


    constructor(page: Page){

        this.page = page
        this.username = this.page.getByPlaceholder("Username")
        this.password = this.page.getByPlaceholder("Password")
        this.login = this.page.getByRole('button', {name : "Login"})
        this.acceptedUsername = "//div[@data-test='login-credentials']"
        this.acceptedPassword = "//div[@class='login_password']"

    }

    async launch(){

        await this.page.goto("https://www.saucedemo.com/")
        expect(this.page).toHaveTitle("Swag Labs")
    }

    async enterCreds(){
        
        await this.username.clear()
        await this.username.fill(testdatadefine.username)

        await this.password.clear()
        await this.password.fill(testdatadefine.password)

        await this.login.click()
    }

    async getuidata(){

        const textUsername = await this.page.locator(this.acceptedUsername).innerText()
        const textPassword = await this.page.locator(this.acceptedPassword).innerText()
        console.log(textPassword)
        console.log(textUsername)
    }



}