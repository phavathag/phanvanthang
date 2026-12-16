const {test,expect}=require('@playwright/test');
const origin=process.env.PINYIN_TEST_URL||'http://127.0.0.1:8080';
for(const [width,height] of [[360,640],[390,844],[844,390],[768,1024],[1440,900]]){
  test('Pinyin layout and quiz '+width+'x'+height,async({page})=>{
    await page.setViewportSize({width,height});
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto(origin+'/pinyin/');
    await expect(page.locator('#chart button[data-s]')).toHaveCount(411);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
    const opener=page.locator('#quizOpen');
    await opener.click();
    await expect(page.locator('#quizDialog')).toBeVisible();
    await expect(page.locator('#quizListen')).toBeFocused();
    const bounds=await page.locator('#quizDialog').boundingBox();
    expect(bounds.x).toBeGreaterThanOrEqual(-1);
    expect(bounds.y).toBeGreaterThanOrEqual(-1);
    expect(bounds.x+bounds.width).toBeLessThanOrEqual(width+1);
    expect(bounds.y+bounds.height).toBeLessThanOrEqual(height+1);
    await page.keyboard.press('Escape');
    await expect(page.locator('#quizDialog')).not.toBeVisible();
    await expect(opener).toBeFocused();
    expect(errors).toEqual([]);
  });
}
