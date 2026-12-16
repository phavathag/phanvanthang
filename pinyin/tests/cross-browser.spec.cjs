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
    expect(await page.evaluate(()=>getComputedStyle(document.documentElement).backgroundColor)).toBe(theme==='light'?'rgb(255, 255, 255)':'rgb(13, 17, 23)');
    await expect(page.locator('#chart button[data-s]')).toHaveCount(411);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
    const palette=await page.evaluate(()=>{
      const probe=document.createElement('span');
      document.body.append(probe);
      const resolve=name=>{
        probe.style.color='var('+name+')';
        return getComputedStyle(probe).color;
      };
      const values=['--ui-button','--ui-button-text','--ui-hover','--ui-press','--ui-disabled-text','--focus-ring','--ui-primary','--ui-primary-text','--learning-fill','--learning-ink','--green','--red','--yellow'].map(resolve);
      probe.remove();
      return values;
    });
    expect(palette).toEqual(theme==='light'
      ?['rgb(246, 248, 250)','rgb(31, 35, 40)','rgb(234, 238, 242)','rgb(209, 217, 224)','rgb(89, 99, 110)','rgb(9, 105, 218)','rgb(26, 127, 55)','rgb(255, 255, 255)','rgb(221, 244, 255)','rgb(9, 105, 218)','rgb(26, 127, 55)','rgb(207, 34, 46)','rgb(154, 103, 0)']
      :['rgb(21, 27, 35)','rgb(240, 246, 252)','rgb(33, 40, 48)','rgb(61, 68, 77)','rgb(145, 152, 161)','rgb(68, 147, 248)','rgb(35, 134, 54)','rgb(255, 255, 255)','rgb(19, 45, 77)','rgb(121, 192, 255)','rgb(63, 185, 80)','rgb(248, 81, 73)','rgb(227, 179, 65)']);
    const themeColors=await page.evaluate(()=>{
      const style=s=>{const c=getComputedStyle(document.querySelector(s));return [c.backgroundColor,c.color,c.borderTopColor];};
      return {frame:style('.topbar'),matrixHeader:style('#chart thead th'),field:style('#query'),button:style('#quizOpen'),meta:document.querySelector('meta[name="theme-color"]').content};
    });
    const frame=theme==='light'?'rgb(246, 248, 250)':'rgb(21, 27, 35)';
    const ink=theme==='light'?'rgb(31, 35, 40)':'rgb(240, 246, 252)';
    const edge=theme==='light'?'rgb(209, 217, 224)':'rgb(61, 68, 77)';
    expect(themeColors.frame[0]).toBe(frame);
    expect(themeColors.matrixHeader).toEqual([frame,ink,edge]);
    expect(themeColors.field).toEqual([frame,ink,edge]);
    expect(themeColors.button).toEqual([frame,ink,edge]);
    expect(themeColors.meta).toBe(theme==='light'?'#f6f8fa':'#151b23');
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
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.locator('#query').fill('ni');
    const syllable=page.locator('#chart button[data-s="ni"]:visible,#mobileMatches button[data-s="ni"]:visible').first();
    await syllable.click();
    await page.locator('#toneGrid button[data-tone="3"]').click();
    await expect(page.locator('#toneGrid button[data-tone="3"]')).toHaveAttribute('aria-pressed','true');
    // Moving away removes hover paint; distinguish the steady selected state.
    await page.mouse.move(0,0);
    const selectedColors=await page.locator('#toneGrid button[aria-pressed="true"]').evaluate(el=>{const c=getComputedStyle(el);return [c.backgroundColor,c.color];});
    expect(selectedColors).toEqual(theme==='light'?['rgb(221, 244, 255)','rgb(9, 105, 218)']:['rgb(19, 45, 77)','rgb(121, 192, 255)']);
    const geometry=await page.evaluate(()=>{
      const player=document.querySelector('#player');
      const button=document.querySelector('#toneGrid button[aria-pressed="true"]');
      const label=button.querySelector('strong'),icon=button.querySelector('.tone-playback-icon');
      const previous=player.dataset.playback;
      const rect=el=>{const r=el.getBoundingClientRect();return [r.x,r.y,r.width,r.height];};
      try{
        return ['idle','playing','paused'].map(state=>{
          player.dataset.playback=state;
          const b=rect(button),l=rect(label),style=getComputedStyle(icon);
          return {b,l,centered:Math.abs(b[0]+b[2]/2-l[0]-l[2]/2)<1.1&&Math.abs(b[1]+b[3]/2-l[1]-l[3]/2)<1.1,
            visibility:style.visibility,animation:style.animationName,duration:style.animationDuration};
        });
      }finally{player.dataset.playback=previous;}
    });
    for(const state of geometry){
      expect(state.centered).toBe(true);
      for(const key of ['b','l']) state[key].forEach((v,i)=>expect(Math.abs(v-geometry[0][key][i])).toBeLessThan(0.1));
    }
    expect(geometry.map(x=>[x.visibility,x.animation,x.duration])).toEqual([
      ['hidden','none','0s'],['visible','tone-speaker-waves','0.9s'],['visible','none','0s']
    ]);
    if(width>=640&&width<=1000&&height<=500&&width>height){
      await expect(opener).toBeVisible();
      await opener.click({timeout:5000});
      await expect(page.locator('#quizDialog')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.locator('#quizDialog')).not.toBeVisible();
    }
    expect(errors).toEqual([]);
  });
}
