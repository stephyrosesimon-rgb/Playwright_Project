# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: blazeproject_signup.spec.js >> Demo Project signup-page
- Location: tests\blazeproject_signup.spec.js:5:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Sign up successful."
Received: "This user already exist."
```

# Test source

```ts
  1  | import {expect} from '@playwright/test'
  2  | export class Signup{
  3  |     constructor(page){
  4  |         this.page=page
  5  |         this.sign=page.locator('#signin2')
  6  |         this.username=page.locator('#sign-username')
  7  |         this.password=page.locator('#sign-password')
  8  |         this.signbutton=page.locator('//button[text()="Sign up"]')
  9  |         this.closebutton = page.locator('//div[@id="signInModal"]//button[text()="Close"]')
  10 | 
  11 |     }
  12 |     async navigatetoapplication(){
  13 |         await this.page.goto('https://www.demoblaze.com/')
  14 |     }
  15 |     async applicationpageassertion(){
  16 |         await expect(this.page).toHaveTitle('STORE')
  17 |     }
  18 |     async signupdata(usernamevalue,passwordvalue)
  19 |     {
  20 |         await this.sign.click()
  21 |         await this.username.fill(usernamevalue)
  22 |         await this.password.fill(passwordvalue)
  23 |         await this.signbutton.click()
  24 |     }
  25 |     async signupandclose(usernamevalue,passwordvalue)
  26 |     {   
  27 |         await this.sign.click()
  28 |         await this.username.fill(usernamevalue)
  29 |         await this.password.fill(passwordvalue)
  30 |         await this.closebutton.click()
  31 | 
  32 |     }
  33 |     async alertmessage(){
  34 |         this.page.on('dialog', async dilbox=>{
> 35 |             expect(dilbox.message()).toBe('Sign up successful.')
     |                                      ^ Error: expect(received).toBe(expected) // Object.is equality
  36 |             await dilbox.accept()
  37 |         })
  38 | 
  39 |     }
  40 | 
  41 | }
```