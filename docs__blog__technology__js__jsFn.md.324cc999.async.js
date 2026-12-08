"use strict";(self.webpackChunkanima=self.webpackChunkanima||[]).push([[2389],{98600:(function(d,u,n){n.r(u);var s=n(83754),o=n(68411),r=n(72700),m=n(86077),E=n(49944),l=n(21477),h=n(4198),x=n(46867),c=n(87926),a=n(20045),_=n(96540),t=n(77377),e=n(74848);function i(){return(0,e.jsx)(c.LO,{children:(0,e.jsx)(_.Suspense,{fallback:(0,e.jsx)(a.A,{}),children:(0,e.jsx)(e.Fragment,{children:(0,e.jsxs)("div",{className:"markdown",children:[(0,e.jsxs)("h2",{id:"1\u7981\u7528\u6D4F\u89C8\u5668\u524D\u8FDB\u540E\u9000",children:[(0,e.jsx)("a",{"aria-hidden":"true",tabIndex:"-1",href:"#1\u7981\u7528\u6D4F\u89C8\u5668\u524D\u8FDB\u540E\u9000",children:(0,e.jsx)("span",{className:"icon icon-link"})}),"1.\u7981\u7528\u6D4F\u89C8\u5668\u524D\u8FDB\u540E\u9000"]}),(0,e.jsx)(l.A,{lang:"ts",children:t.texts[0].value}),(0,e.jsxs)("h2",{id:"2\u5168\u5C4F",children:[(0,e.jsx)("a",{"aria-hidden":"true",tabIndex:"-1",href:"#2\u5168\u5C4F",children:(0,e.jsx)("span",{className:"icon icon-link"})}),"2.\u5168\u5C4F"]}),(0,e.jsxs)("h3",{id:"1\u5224\u65AD\u6D4F\u89C8\u5668\u662F\u5426\u652F\u6301\u5168\u5C4F",children:[(0,e.jsx)("a",{"aria-hidden":"true",tabIndex:"-1",href:"#1\u5224\u65AD\u6D4F\u89C8\u5668\u662F\u5426\u652F\u6301\u5168\u5C4F",children:(0,e.jsx)("span",{className:"icon icon-link"})}),"1.\u5224\u65AD\u6D4F\u89C8\u5668\u662F\u5426\u652F\u6301\u5168\u5C4F"]}),(0,e.jsx)(l.A,{lang:"ts",children:t.texts[1].value}),(0,e.jsxs)("h3",{id:"2\u5224\u65AD\u662F\u5426\u662F\u5168\u5C4F",children:[(0,e.jsx)("a",{"aria-hidden":"true",tabIndex:"-1",href:"#2\u5224\u65AD\u662F\u5426\u662F\u5168\u5C4F",children:(0,e.jsx)("span",{className:"icon icon-link"})}),"2.\u5224\u65AD\u662F\u5426\u662F\u5168\u5C4F"]}),(0,e.jsx)(l.A,{lang:"ts",children:t.texts[2].value}),(0,e.jsxs)("h3",{id:"3\u5207\u6362\u5168\u5C4F",children:[(0,e.jsx)("a",{"aria-hidden":"true",tabIndex:"-1",href:"#3\u5207\u6362\u5168\u5C4F",children:(0,e.jsx)("span",{className:"icon icon-link"})}),"3.\u5207\u6362\u5168\u5C4F"]}),(0,e.jsx)(l.A,{lang:"ts",children:t.texts[3].value}),(0,e.jsxs)("h3",{id:"4\u5168\u5C4F\u4E8B\u4EF6\u76D1\u542C",children:[(0,e.jsx)("a",{"aria-hidden":"true",tabIndex:"-1",href:"#4\u5168\u5C4F\u4E8B\u4EF6\u76D1\u542C",children:(0,e.jsx)("span",{className:"icon icon-link"})}),"4.\u5168\u5C4F\u4E8B\u4EF6\u76D1\u542C"]}),(0,e.jsx)(l.A,{lang:"ts",children:t.texts[4].value})]})})})})}u.default=i}),77377:(function(d,u,n){n.r(u);const s=[{value:`  const handleRedirectCurrentPage = () => {
    history.pushState(null, null, location.href);
  };

  useEffect(() => {
    // \u901A\u8FC7\u91CD\u5B9A\u5411\u5230\u5F53\u524D\u9875\u7981\u7528\u6D4F\u89C8\u5668\u7684\u524D\u8FDB\u540E\u9000\u4E8B\u4EF6
    window.addEventListener('popstate', handleRedirectCurrentPage);
    return () => {
      // \u79FB\u9664\u4E8B\u4EF6\u76D1\u542C\u5668
      window.removeEventListener('popstate', handleRedirectCurrentPage);
    };
  }, []);
`,paraId:0,tocIndex:0},{value:`function isFullScreenSupported() {
  return !!(
    document.fullscreenEnabled ||
    document.mozFullScreenEnabled ||
    document.msFullscreenEnabled ||
    document.webkitSupportsFullscreen
  );
}
`,paraId:1,tocIndex:2},{value:`function isFullScreen() {
  return !!(
    document.fullscreenElement ||
    document.mozFullScreenElement ||
    document.msFullscreenElement ||
    document.webkitFullscreenElement
  );
}
`,paraId:2,tocIndex:3},{value:`export function toggleFullScreen(element, isFullScreen) {
  if (!isFullScreenSupported()) return;

  // \u8BBE\u7F6E\u5168\u5C4F
  if (isFullScreen) {
    if (element.requestFullscreen) {
      element.requestFullscreen();
    } else if (element.mozRequestFullScreen) {
      element.mozRequestFullScreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    }
    return;
  }

  // \u9000\u51FA\u5168\u5C4F
  if (document.exitFullscreen) {
    document.exitFullscreen();
  } else if (document.mozCancelFullScreen) {
    // Firefox
    document.mozCancelFullScreen();
  } else if (document.webkitExitFullscreen) {
    // Chrome, Safari and Opera
    document.webkitExitFullscreen();
  } else if (document.msExitFullscreen) {
    // IE/Edge
    document.msExitFullscreen();
  }
}
`,paraId:3,tocIndex:4},{value:`function addFullScreenListener(callback) {
  if (document.addEventListener) {
    document.addEventListener('fullscreenchange', callback);
    document.addEventListener('mozfullscreenchange', callback);
    document.addEventListener('webkitfullscreenchange', callback);
    document.addEventListener('MSFullscreenChange', callback);
  }
}

function removeFullScreenListener(callback) {
  if (document.removeEventListener) {
    document.removeEventListener('fullscreenchange', callback);
    document.removeEventListener('mozfullscreenchange', callback);
    document.removeEventListener('webkitfullscreenchange', callback);
    document.removeEventListener('MSFullscreenChange', callback);
  }
}
`,paraId:4,tocIndex:5}];n.d(u,["texts",0,s])})}]);
