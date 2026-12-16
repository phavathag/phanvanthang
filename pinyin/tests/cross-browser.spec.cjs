const {test,expect}=require('@playwright/test');
const origin=process.env.PINYIN_TEST_URL||'http://127.0.0.1:8080';
for(const [width,height] of [[360,640],[390,844],[844,390],[768,1024],[1440,900]]){
  for(const theme of ['light','dark']) test('Pinyin '+theme+' layout and quiz '+width+'x'+height,async({page})=>{
    await page.setViewportSize({width,height});
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto(origin+'/pinyin/');
    await expect(page.locator('html')).toHaveAttribute('data-theme','light');
    await page.locator('#settingsToggle').click();
    await page.locator('#appearanceMode').selectOption(theme);
    await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
    await page.locator('#settingsClose').click();
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
    expect(await page.evaluate(()=>getComputedStyle(document.documentElement).colorScheme)).toBe(theme);
    expect(await page.evaluate(()=>getComputedStyle(document.documentElement).backgroundColor)).toBe(theme==='light'?'rgb(255, 255, 255)':'rgb(33, 33, 33)');
    await expect(page.locator('#chart button[data-s]')).toHaveCount(411);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
    const opener=page.locator('#quizOpen');
    const contrast=await opener.evaluate(button=>{
      const style=getComputedStyle(button);
      function luminance(rgb){
        const [r,g,b]=rgb.match(/\d+/g).map(Number).map(n=>n/255)
          .map(x=>x<=0.04045?x/12.92:((x+0.055)/1.055)**2.4);
        return 0.2126*r+0.7152*g+0.0722*b;
      }
      const a=luminance(style.color),b=luminance(style.backgroundColor);
      return (Math.max(a,b)+0.05)/(Math.min(a,b)+0.05);
    });
    expect(contrast).toBeGreaterThanOrEqual(4.5);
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
