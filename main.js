const {app,BrowserWindow,Menu}=require('electron');
const path=require('path');
app.whenReady().then(()=>{
  Menu.setApplicationMenu(null);
  const win=new BrowserWindow({width:1280,height:720,backgroundColor:'#000',title:'BlockCraft',
    webPreferences:{backgroundThrottling:false,autoplayPolicy:'no-user-gesture-required'}});
  win.webContents.on('before-input-event',(e,i)=>{
    if(i.type==='keyDown'&&i.key==='F11'){win.setFullScreen(!win.isFullScreen());e.preventDefault()}
  });
  win.loadFile(path.join(__dirname,'index.html'));
});
app.on('window-all-closed',()=>app.quit());
