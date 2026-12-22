chrome.action.onClicked.addListener(async tab => {
  if (!tab.id) return;
  const tabId=tab.id;
  const badge=async(text,title)=>{
    await chrome.action.setBadgeText({tabId,text});
    await chrome.action.setTitle({tabId,title});
  };
  try {
    if (!tab.url?.startsWith('https://chatgpt.com/')) {
      await chrome.tabs.create({url:'https://chatgpt.com/'});
      return;
    }
    const [frame]=await chrome.scripting.executeScript({
      target:{tabId},world:'MAIN',files:['panel.js']
    });
    if(!['open','closed','busy'].includes(frame?.result))throw Error('Panel not ready');
    await badge('',chrome.i18n.getMessage(frame.result==='open'?'closePanel':'openPanel'));
  } catch {
    await badge('!', chrome.i18n.getMessage('refreshTab')).catch(()=>{});
  }
});
