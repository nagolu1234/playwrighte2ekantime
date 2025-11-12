import {Page} from '@playwright/test'
export class BasePage
{
    readonly page:Page;
    constructor(page:Page)
    {
        this.page=page;
    }

    //Methods
    async waitForNetworkIdle()
    {
        await this.page.waitForLoadState('networkidle');

    }
    async waitForDomContentLoaded()
    {
        await this.page.waitForLoadState('domcontentloaded');

    }


}