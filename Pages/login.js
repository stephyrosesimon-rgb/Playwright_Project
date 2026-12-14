import {expect} from '@playwright/test'
export class Login
{
    constructor(page)
    {
        this.page=page
        this.login=page.locator('#login2')
        this.username=page.locator('#loginusername')
        this.password=page.locator('#loginpassword')
        this.loginbutton=page.locator('//button[text()="Log in"]')
        this.welcomemessage=page.locator('#nameofuser')
        this.logout=page.locator('#logout2')
        this.closebutton=page.locator('//div[@id="logInModal"]//button[text()="Close"]')

    }
    async navigatetoapplication()
    {
        await this.page.goto('https://www.demoblaze.com/')
    }
    async applicationassertion()
    {
        await expect(this.page).toHaveTitle('STORE')
    }
    async logindata(usernamevalue,passwordvalue)
    {
        await this.login.click()
        await this.username.fill(usernamevalue)
        await this.password.fill(passwordvalue)
        await this.loginbutton.click()
    }

    async loginassertion(usernamevalue)
    {
        await expect(this.welcomemessage).toBeVisible()
        await expect(this.welcomemessage).toHaveText('Welcome '+usernamevalue)
        await expect(this.logout).toBeVisible()
        await expect(this.login).toBeHidden()
    }
    async invalidloginassertion()
    {
        await expect(this.welcomemessage).toBeHidden()
        await expect(this.logout).toBeHidden()
        await expect(this.login).toBeVisible()
    }

    async alertmessagehandling()
    {
        this.page.on('dialog', async dilbox=>{
            expect(dilbox.message()).toBe('User does not exist.')
            await dilbox.accept()
        })
    }
    async closepopup()
    {
        await this.closebutton.click()
    }
}