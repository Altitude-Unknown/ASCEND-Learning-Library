import {test, expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const width of [1440,768,390,320]) {
 test(`Responsive pages and accessibility at ${width}px`, async ({page}) => {
  await page.setViewportSize({width, height:1000});
  for (const path of ['/','/learn/','/part107/','/part107/airspace/','/resources/airspace-video/','/library/','/teachers/','/downloads/','/videos/','/uas/trainer-airplane/','/uas/fixed-wing-research/','/electronics/','/resources/transmitter-v4-pcb/','/resources/flight-controller-v4-pcb/','/resources/receiver-v5-pcb/','/resources/transmitter-case/','/resources/trainer-bench-test-cradle/','/resources/remote-aircraft-textbook/','/resources/trainer-tpu-parts/','/resources/trainer-step-parts/','/resources/flight-lab-rc/','/resources/flight-lab-rc-setup-video/','/resources/transmitter-configurator/','/resources/atis-captioned-video/','/resources/fixed-wing-launch-video/','/resources/mission-planner-video/','/resources/qgroundcontrol-mission-video/','/resources/spektrum-model-setup-video/','/resources/regulations-video/','/resources/weather-activity/','/resources/yellowstone-guide/','/about/','/science/','/project/','/radiosondes/']) {
   await page.goto(path);
   await expect(page.locator('h1')).toHaveCount(1);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1)).toBeTruthy();
   const scan=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();
   expect(scan.violations, JSON.stringify(scan.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({html:n.html,summary:n.failureSummary}))})),null,2)).toEqual([]);
  }
 });
}
test('Filter combinations, empty state, clear, and shareable query', async({page})=>{
 await page.goto('/library/?topic=fabrication');
 await expect(page.locator('[data-resource]:visible')).toHaveCount(13);
 await expect(page.locator('[data-resource]:visible').filter({hasText:'Sensor Mount'})).toHaveCount(1);
 await page.getByRole('button',{name:'Clear filters'}).click();
 await expect(page.locator('[data-resource]:visible')).toHaveCount(114);
 await page.getByLabel('Search this collection').fill('PurpleAir');
 await expect(page.locator('[data-resource]:visible')).toHaveCount(1);
 await page.getByLabel('Audience',{exact:true}).selectOption('Pod Leads');
 await expect(page.locator('[data-resource]:visible')).toHaveCount(1);
 await page.getByLabel('Type',{exact:true}).selectOption('Book');
 await expect(page.locator('[data-empty]')).toBeVisible();
 await page.getByRole('button',{name:'Clear filters'}).click();
 await expect(page.locator('[data-resource]:visible')).toHaveCount(114);
});
test('Site search resolves the requested example terms',async({page})=>{
 for(const term of ['airspace','PurpleAir','STL','Part 107','balloon tracking','PM2.5','wildfire smoke','radiosondes','pod leads']) {
  await page.goto('/search/?q='+encodeURIComponent(term));
  await expect(page.locator('.pagefind-ui__result-link').first()).toBeVisible({timeout:15000});
  expect(await page.locator('.pagefind-ui__result-link').count()).toBeGreaterThan(0);
 }
 const scan=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();
 expect(scan.violations).toEqual([]);
});
test('Keyboard navigation and mobile menu',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/');
 await page.keyboard.press('Tab');await expect(page.getByRole('link',{name:'Skip to main content'})).toBeFocused();
 await page.keyboard.press('Enter');await expect(page.locator('#main')).toBeFocused();
 const summary=page.locator('.topic-menu summary');await summary.focus();await page.keyboard.press('Enter');
 await expect(page.getByRole('navigation',{name:'Site menu'})).toBeVisible();
 await expect(page.getByRole('navigation',{name:'Site menu'}).getByRole('link',{name:'Radiosondes'})).toBeVisible();
 await page.keyboard.press('Escape');await expect(summary).toBeFocused();
 await expect(page.getByRole('navigation',{name:'Site menu'})).not.toBeVisible();
});
test('UAS page links to the Part 107 course up front',async({page})=>{
 await page.goto('/uas/');
 const course=page.locator('.section-courses').getByRole('link',{name:/FAA Part 107 Remote Pilot course/});
 await expect(course).toBeVisible();
 await course.click();await expect(page).toHaveURL(/\/part107\/$/);
});
test('Desktop menus group Learn, Data, Community, and About',async({page})=>{
 await page.setViewportSize({width:1280,height:900});await page.goto('/');
 const nav=page.getByRole('navigation',{name:'Primary navigation'});
 await expect(nav.locator('summary.is-current')).toHaveCount(0);
 await expect(page.locator('.topic-menu')).toBeHidden();
 const learn=nav.locator('summary',{hasText:'Learn'});await learn.click();
 await expect(nav.locator('.nav-panel').first().getByRole('link')).toHaveText(['UAS','High-Altitude Balloons','Radiosondes','Air Quality & the ASCEND Logger','Electronic Designs','Resource library']);
 await nav.locator('summary',{hasText:'Data'}).click();
 await expect(nav.getByRole('link',{name:'Radiosondes'})).toBeHidden();
 await expect(nav.getByRole('link',{name:'Data Explorer'})).toBeVisible();
 await page.keyboard.press('Escape');await expect(nav.getByRole('link',{name:'Data Explorer'})).toBeHidden();
 await expect(nav.locator('summary',{hasText:'Data'})).toBeFocused();
 await nav.locator('summary',{hasText:'About'}).click();await nav.getByRole('link',{name:'ASCEND Leadership'}).click();
 await expect(page).toHaveURL(/\/leadership\/$/);
 await expect(nav.locator('summary',{hasText:'About'})).toHaveClass(/is-current/);
 await nav.locator('summary',{hasText:'Learn'}).click();await nav.getByRole('link',{name:'Radiosondes'}).click();
 await expect(page.locator('h1')).toHaveText('Radiosondes');
 await expect(page.locator('.subtopic')).toHaveCount(6);
 await page.goto('/learn/');await expect(page.locator('h1')).toHaveText('Learn with ASCEND');
 await expect(page.locator('.module-card.is-planned')).toHaveCount(2);
});
test('No fabricated files or unsolicited YouTube embeds', async({page})=>{
 await page.goto('/resources/airspace-video/');
 await expect(page.locator('iframe')).toHaveCount(0);
 await expect(page.getByRole('button',{name:/Load video:/})).toBeVisible();
 await page.goto('/resources/sensor-mount/');
 await expect(page.getByRole('button',{name:'Download STL'})).toBeDisabled();
});
test('Pages and resource links remain usable without JavaScript',async({browser})=>{
 const context=await browser.newContext({javaScriptEnabled:false});const page=await context.newPage();
 await page.goto('http://127.0.0.1:8081/library/');await expect(page.locator('[data-resource]')).toHaveCount(114);
 await page.getByRole('link',{name:'Airspace Student Worksheet',exact:true}).click();
 await expect(page.locator('h1')).toHaveText('Airspace Student Worksheet');await context.close();
});

test('Imported books, slides, and project parts link to actual files',async({page,request})=>{
 for(const route of ['/resources/weather-presentation/','/resources/operations-presentation/']) {
  await page.goto(route);
  const pdf=page.getByRole('link',{name:/^View PDF/});
  await expect(pdf).toBeVisible();
  const response=await request.get(await pdf.getAttribute('href'),{headers:{Range:'bytes=0-4'}});
  expect(response.ok()).toBeTruthy();
  expect((await response.body()).subarray(0,5).toString()).toBe('%PDF-');
 }
 await page.goto('/resources/trainer-tpu-parts/');
 await expect(page.getByRole('link',{name:/^Download STL/})).toHaveCount(3);
 await page.goto('/resources/trainer-step-parts/');
 const step=page.getByRole('link',{name:/^Download STEP/});
 await expect(step).toHaveCount(17);
 const stepFile=await request.get(await step.first().getAttribute('href'),{headers:{Range:'bytes=0-12'}});
 expect(stepFile.ok()).toBeTruthy();
 expect((await stepFile.body()).subarray(0,13).toString()).toBe('ISO-10303-21;');
 await page.goto('/uas/team-kit/');
 const sizeCheck=page.getByRole('link',{name:/Hardware size check/});
 const sizePdf=await request.get(await sizeCheck.getAttribute('href'),{headers:{Range:'bytes=0-4'}});
 expect(sizePdf.ok()).toBeTruthy();
 expect((await sizePdf.body()).subarray(0,5).toString()).toBe('%PDF-');
 await page.goto('/resources/transmitter-case/');
 await expect(page.getByRole('link',{name:/^Download STEP/})).toHaveCount(5);
 await page.goto('/resources/transmitter-quick-reference/');
 const card=page.getByRole('link',{name:/^Download PDF/});
 await expect(card).toHaveCount(1);
 const cardFile=await request.get(await card.getAttribute('href'),{headers:{Range:'bytes=0-4'}});
 expect((await cardFile.body()).subarray(0,5).toString()).toBe('%PDF-');
 await page.goto('/uas/trainer-airplane/');
 await page.getByRole('link',{name:'ASCEND Trainer Airplane Build Instructions',exact:true}).click();
 await expect(page.locator('#files')).toHaveCount(0);
 await expect(page.getByRole('link',{name:'Chapter 4: Building a Fixed Wing Aircraft',exact:true})).toHaveAttribute('href','/build-fixed-wing/textbook/building-a-fixed-wing-aircraft/');
});

test('Web resources are discoverable by subject, platform, and activity without duplicating pages',async({page})=>{
 await page.goto('/library/?subject=Atmospheric+Science&platform=Satellite+Data&activity=Data+Analysis');
 await expect(page.locator('[data-resource]:visible')).toHaveCount(1);
 await page.locator('[data-resource]:visible').getByRole('link',{name:'Science & Research Questions',exact:true}).click();
 await expect(page).toHaveURL(/\/science\/$/);
 await expect(page.locator('h1')).toHaveText('Science & Research Questions');
 await expect(page.getByRole('heading',{name:'Attribution & review'})).toBeVisible();
 await expect(page.getByRole('button',{name:'Open resource'})).toHaveCount(0);
 await page.goto('/library/?platform=Fixed-Wing+UAS&activity=Building+%26+Integration');
 await expect(page.locator('[data-resource]:visible')).toHaveCount(18);
 await page.getByRole('button',{name:'Clear filters'}).click();
 await expect(page.locator('[data-resource]:visible')).toHaveCount(114);
});

test('New Part 107 activities and YELLOWSTONE documents have readable PDFs and native files', async({page,request})=>{
 for (const id of ['regulations-activity','airspace-worksheet','dfw-airspace-chart','weather-activity','loading-performance-activity','operations-activity','uas-field-applications','dronezone-activity','yellowstone-guide','yellowstone-io-map']) {
  await page.goto('/resources/'+id+'/');
  const pdf=page.getByRole('link',{name:/^View PDF/});
  await expect(pdf).toBeVisible();
  const response=await request.get(await pdf.getAttribute('href'));
  expect(response.ok()).toBeTruthy();
  expect((await response.body()).subarray(0,5).toString()).toBe('%PDF-');
 }
 await page.goto('/resources/yellowstone-design-files/');
 for(const format of ['F3Z','SCH','BRD'])await expect(page.getByRole('link',{name:new RegExp('^Download '+format)})).toBeVisible();
 await page.goto('/resources/yellowstone-buildsheet/');
 await expect(page.getByRole('link',{name:/^Download XLSX/})).toBeVisible();
 await page.goto('/part107/weather/');
 await expect(page.getByRole('link',{name:'Weather Interpretation Activity',exact:true})).toBeVisible();
 await page.goto('/ballooning/');
 await expect(page.getByRole('link',{name:'YELLOWSTONE PCB Guide',exact:true}).first()).toBeVisible();
});


test('Published lessons load YouTube only on request and retain a direct link', async({page})=>{
 await page.route('https://www.youtube-nocookie.com/**',route=>route.fulfill({contentType:'text/html',body:'<title>Video test frame</title>'}));
 for(const [name,id] of [['airspace','DUzC1lTjQJk'],['regulations','6_vm2nQtgQM'],['operations','Z9VZ-8zJkJ4'],['loading-performance','Y0MSfvZialw'],['tfr', 'j2-7djCYNcc'],['aviation-weather', 'pzHEfzTi3mI'],['flight-service', 'hgBdksCAdeI'],['metar', 'SWFE3yazpp4'],['atis-captioned', '3acRn61LJGo'],['atis-listening', '1kZq8FwL6Y0'],['fixed-wing-launch', 'Es1En_LPqDA'],['esc-programming', 'G8Hm2jxW3rY'],['spektrum-model-setup', 'aAAzVhM4dgQ'],['motor-esc-connection', 'IjSNAErO1Dk'],['esc-receiver-connection', 'rFiI6Vqx3yM'],['spektrum-new-model', 'ctCNojHtejY'],['servo-receiver-connection', 'DaCcsg5hr5k'],['motor-direction', '9QDkdhOt4qg'],['battery-charging', '1Vfgq-lmDzQ'],['stitched-hinges', 'QAC0VP8KUZQ'],['control-surfaces', 'gp-BkrN4Qbc'],['flight-controller-rx', '_cM8cGj2jXw'],['buddy-box', '2QqY0Tcj-Wg'],['hand-launch', '-i_BKq_ZT6A'],['first-takeoff', 'gkOefM1J2gs'],['landing', 'yxC_W0QiNTE'],['spektrum-binding', 'yuYsWz5tQts'],['mission-planner', 'msD4o5iYLZY'],['traffic-patterns', '9VYylorEKlg']]){
  await page.goto('/resources/'+name+'-video/');
  await expect(page.locator('iframe')).toHaveCount(0);
  await expect(page.getByRole('link',{name:/Watch on YouTube/})).toHaveAttribute('href','https://www.youtube.com/watch?v='+id);
  await page.getByRole('button',{name:/Load video:/}).click();
  await expect(page.locator('iframe')).toHaveAttribute('src','https://www.youtube-nocookie.com/embed/'+id);
 }
});

test('UAS page lists courses in the recommended order for a new team', async ({page}) => {
 await page.goto('/uas/');
 await expect(page.locator('.section-courses .section-heading p')).toHaveText('Suggested order for a new team; take them in any order you like.');
 await expect(page.locator('.section-courses .course-card h3')).toHaveText(['FAA Part 107 Remote Pilot course', 'Electrical Basics', 'UAS Hardware and Electronics', 'Advanced Sensors', 'Flight Controllers', 'PID Controllers', 'Camera and Video Systems', 'Building a Fixed-Wing UAS', 'Building a Multirotor UAS', 'Learning to Fly a UAS']);
});

test('Electronic Designs is a downloads page, not a course page', async ({page}) => {
 await page.goto('/electronics/');
 await expect(page.locator('.section-courses')).toHaveCount(0);
 await expect(page.locator('#flight-controller a[href="/resources/flight-controller-v4-setup/"]')).toHaveCount(1);
 await expect(page.locator('#rc-transmitter a[href="/resources/transmitter-configurator/"]')).toHaveCount(1);
 for (const id of ['yellowstone-design-files', 'yellowstone-guide', 'yellowstone-io-map', 'yellowstone-buildsheet']) await expect(page.locator(`#yellowstone a[href="/resources/${id}/"]`)).toHaveCount(1);
 await expect(page.locator('#yellowstone')).not.toContainText('coming soon');
});
