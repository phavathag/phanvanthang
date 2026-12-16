const {defineConfig}=require('@playwright/test');
module.exports=defineConfig({
  testDir:__dirname,
  testMatch:'cross-browser.spec.cjs',
  timeout:30000,
  workers:2,
  reporter:'list',
  use:{trace:'retain-on-failure'},
  projects:['chromium','firefox','webkit'].map(browserName=>({name:browserName,use:{browserName}})),
  webServer:{
    command:'python3 -m http.server 8080 --bind 127.0.0.1',
    cwd:require('node:path').resolve(__dirname,'../..'),
    url:'http://127.0.0.1:8080/pinyin/',
    reuseExistingServer:false,
    timeout:30000
  }
});
