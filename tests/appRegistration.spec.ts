import {test,expect} from '@playwright/test'
import {HomePage}from '../pages/HomePage'
import {RegistrationPage}from'../pages/RegistrationPage'
import {TestConfig}from'../test.config'
test ('User Reg test', async({page})=>{

    const config=new TestConfig();
    await page.goto(config.appUrl);


})