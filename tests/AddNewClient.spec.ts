import{test,expect} from '@playwright/test';
import{BasePage} from '../pages/basePage';
import{intakeSelectionPage} from '../pages/IntakeSelection';
import{AddIntakePage} from '../pages/add intake';
test('Add New Client Test', async ({page})=>
{
    test.setTimeout(180000);
    // Load admin authentication state
    await page.goto('https://working.kantimehealth.net/HH/Z1/UI/Common/DashboardMaster.aspx');
    const intakeredirect =new AddIntakePage(page);
    const newpage=await intakeredirect.navigateToAddIntakePage();
    const intakeoptions =new intakeSelectionPage(newpage);
    await intakeoptions.selectIntakeOption("KT New York","Adam","John");
})