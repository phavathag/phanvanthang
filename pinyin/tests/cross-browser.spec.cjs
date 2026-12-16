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
    const palette=await page.evaluate(()=>{
      const probe=document.createElement('span');
      document.body.append(probe);
      const resolve=name=>{
        probe.style.color='var('+name+')';
        return getComputedStyle(probe).color;
      };
      const values=['--ui-button','--ui-button-text','--ui-hover','--ui-press','--ui-disabled-text','--focus-ring'].map(resolve);
      probe.remove();
      return values;
    });
    expect(palette).toEqual(theme==='light'
      ?['rgb(255, 255, 255)','rgb(13, 13, 13)','rgb(244, 244, 244)','rgb(229, 229, 229)','rgb(103, 103, 103)','rgb(37, 99, 235)']
      :['rgb(33, 33, 33)','rgb(236, 236, 236)','rgb(48, 48, 48)','rgb(66, 66, 66)','rgb(180, 180, 180)','rgb(153, 195, 255)']);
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
