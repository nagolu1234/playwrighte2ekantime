import{Page} from '@playwright/test'
import { BasePage } from './basePage';
export class AddIntakePage extends BasePage{
    constructor(page:Page){
        super(page)
    }   

    async navigateToAddIntakePage(){
        await this.page.getByText("Referral", { exact: true }).click();
        const [newPage]=await Promise.all([this.page.context().waitForEvent("page"),
        this.page.getByRole("cell", { name: "Add New Intake", exact: true }).click()]);
        return newPage;  
    }

}
