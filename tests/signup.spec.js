import {test,expect} from '@playwright/test'
import {Signup} from '../Pages/signup'
import data from '../utils/signupcredentials.json'

test('signup and handling successmessage',async({page})=>{
    const username=data.username
    const password=data.password
    const obj=new Signup(page)
    await obj.navigatetoapplication()
    await obj.applicationpageassertion() 
    await obj.signupdata(username,password)
    await obj.alertsuccessmessage()     
    
})
test('signup and handling duplicatemessage',async({page})=>{
    const username=data.username
    const password=data.password
    const obj=new Signup(page)
    await obj.navigatetoapplication()
    await obj.applicationpageassertion() 
    await obj.signupdata(username,password)
    await obj.signupclick()
    await obj.alertduplicatemessage()     
    
})
test('signup and close',async({page})=>{
    const username=data.username
    const password=data.password
    const obj=new Signup(page)
    await obj.navigatetoapplication()
    await obj.applicationpageassertion()
    await obj.signupdata(username,password)
    await obj.signupandclose()
   
})