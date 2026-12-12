import {expect} from '@playwright/test'
export class Signup{
    constructor(page){
        this.page=page
        this.sign=page.locator('#signin2')
        this.username=page.locator('#sign-username')
        this.password=page.locator('#sign-password')
        this.signbutton=page.locator('//button[text()="Sign up"]')
        this.closebutton = page.locator('//div[@id="signInModal"]//button[text()="Close"]')

    }
    async navigatetoapplication(){
        await this.page.goto('https://www.demoblaze.com/')
    }
    async applicationpageassertion(){
        await expect(this.page).toHaveTitle('STORE')
    }
    async signupdata(usernamevalue,passwordvalue)
    {
        await this.sign.click()
        await this.username.fill(usernamevalue)
        await this.password.fill(passwordvalue)
        await this.signbutton.click()
    }
    async signupandclose(usernamevalue,passwordvalue)
    {   
        await this.sign.click()
        await this.username.fill(usernamevalue)
        await this.password.fill(passwordvalue)
        await this.closebutton.click()

    }
    async alertsuccessmessage(){
        this.page.on('dialog', async dilbox=>{
            expect(dilbox.message()).toBe('Sign up successful.')
            await dilbox.accept()
            
        })

    }
    async alertduplicatemessage(){
        this.page.on('dialog', async dilbox=>{
            expect(dilbox.message()).toBe('This user already exist.')
            await dilbox.accept()
            
        })

    }

}