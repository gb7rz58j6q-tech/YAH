const {app,BrowserWindow,Menu}=require('electron');
app.whenReady().then(()=>{Menu.setApplicationMenu(null);
 const w=new BrowserWindow({width:1280,height:720,backgroundColor:'#1f2a5c'});w.maximize();w.loadFile('www/index.html')});
app.on('window-all-closed',()=>app.quit());
