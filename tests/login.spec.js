import {test,expect} from '@playwright/test'
import { Login } from '../Pages/login'
import data from '../utils/logincredentials.json'
test('Login with valid Credentials',async({page})=>{
    const username=data.validusername
    const password=data.validpassword
    const obj=new Login(page)
    await obj.navigatetoapplication()
    await obj.applicationassertion()
    await obj.logindata(username,password)
    await obj.loginassertion(username)
})
test('Login with invalid username and valid password',async({page})=>{
    const username=data.Invalidusername
    const password=data.validpassword
    const obj=new Login(page)
    await obj.navigatetoapplication()
    await obj.applicationassertion()
    await obj.alertmessagehandling()
    await obj.logindata(username,password)
    await obj.closepopup()
    await obj.invalidloginassertion()
})
test('Login with valid username and invalid password',async({page})=>{
    const username=data.validusername
    const password=data.Invalidpassword
    const obj=new Login(page)
    await obj.navigatetoapplication()
    await obj.applicationassertion()
    await obj.alertmessagehandling()
    await obj.logindata(username,password)
    await obj.closepopup()
    await obj.invalidloginassertion()
})
test('Login with invalid username and invalid password',async({page})=>{
    const username=data.Invalidusername
    const password=data.Invalidpassword
    const obj=new Login(page)
    await obj.navigatetoapplication()
    await obj.applicationassertion()
    await obj.alertmessagehandling()
    await obj.logindata(username,password)
    await obj.closepopup()
    await obj.invalidloginassertion()
    
})