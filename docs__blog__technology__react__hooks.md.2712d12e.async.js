"use strict";(self.webpackChunkanima=self.webpackChunkanima||[]).push([[3188],{69439:(function(r,s,t){t.r(s);var a=t(83754),c=t(68411),_=t(72700),m=t(86077),x=t(49944),u=t(21477),f=t(4198),v=t(46867),o=t(87926),d=t(20045),l=t(96540),n=t(78490),e=t(74848);function i(){return(0,e.jsx)(o.LO,{children:(0,e.jsx)(l.Suspense,{fallback:(0,e.jsx)(d.A,{}),children:(0,e.jsx)(e.Fragment,{children:(0,e.jsxs)("div",{className:"markdown",children:[(0,e.jsxs)("h3",{id:"1-\u5B9E\u73B0useprevious",children:[(0,e.jsx)("a",{"aria-hidden":"true",tabIndex:"-1",href:"#1-\u5B9E\u73B0useprevious",children:(0,e.jsx)("span",{className:"icon icon-link"})}),"1. \u5B9E\u73B0usePrevious"]}),(0,e.jsx)("p",{children:n.texts[0].value}),(0,e.jsx)(u.A,{lang:"ts",children:n.texts[1].value}),(0,e.jsxs)("h3",{id:"2-\u5B9E\u73B0usedebounce",children:[(0,e.jsx)("a",{"aria-hidden":"true",tabIndex:"-1",href:"#2-\u5B9E\u73B0usedebounce",children:(0,e.jsx)("span",{className:"icon icon-link"})}),"2. \u5B9E\u73B0useDebounce"]}),(0,e.jsxs)("p",{children:[n.texts[2].value,(0,e.jsx)("strong",{children:n.texts[3].value}),n.texts[4].value,(0,e.jsx)("strong",{children:n.texts[5].value}),n.texts[6].value]}),(0,e.jsx)(u.A,{lang:"ts",children:n.texts[7].value}),(0,e.jsxs)("h3",{id:"3-\u5B9E\u73B0usethrottle",children:[(0,e.jsx)("a",{"aria-hidden":"true",tabIndex:"-1",href:"#3-\u5B9E\u73B0usethrottle",children:(0,e.jsx)("span",{className:"icon icon-link"})}),"3. \u5B9E\u73B0useThrottle"]}),(0,e.jsx)("p",{children:n.texts[8].value}),(0,e.jsx)(u.A,{lang:"ts",children:n.texts[9].value}),(0,e.jsxs)("h3",{id:"4-\u5B9E\u73B0uselatest",children:[(0,e.jsx)("a",{"aria-hidden":"true",tabIndex:"-1",href:"#4-\u5B9E\u73B0uselatest",children:(0,e.jsx)("span",{className:"icon icon-link"})}),"4. \u5B9E\u73B0useLatest"]}),(0,e.jsxs)("p",{children:[n.texts[10].value,(0,e.jsx)("code",{children:n.texts[11].value}),n.texts[12].value]}),(0,e.jsx)(u.A,{lang:"ts",children:n.texts[13].value}),(0,e.jsxs)("h3",{id:"5-\u5B9E\u73B0useunmount",children:[(0,e.jsx)("a",{"aria-hidden":"true",tabIndex:"-1",href:"#5-\u5B9E\u73B0useunmount",children:(0,e.jsx)("span",{className:"icon icon-link"})}),"5. \u5B9E\u73B0useUnmount"]}),(0,e.jsxs)("p",{children:[n.texts[14].value,(0,e.jsx)("code",{children:n.texts[15].value}),n.texts[16].value]}),(0,e.jsx)(u.A,{lang:"ts",children:n.texts[17].value}),(0,e.jsxs)("h3",{id:"6-\u5B9E\u73B0useupdate",children:[(0,e.jsx)("a",{"aria-hidden":"true",tabIndex:"-1",href:"#6-\u5B9E\u73B0useupdate",children:(0,e.jsx)("span",{className:"icon icon-link"})}),"6. \u5B9E\u73B0useUpdate"]}),(0,e.jsx)("p",{children:n.texts[18].value}),(0,e.jsx)(u.A,{lang:"ts",children:n.texts[19].value}),(0,e.jsxs)("h3",{id:"7-\u5B9E\u73B0useclickaway",children:[(0,e.jsx)("a",{"aria-hidden":"true",tabIndex:"-1",href:"#7-\u5B9E\u73B0useclickaway",children:(0,e.jsx)("span",{className:"icon icon-link"})}),"7. \u5B9E\u73B0useClickAway"]}),(0,e.jsx)("p",{children:n.texts[20].value}),(0,e.jsx)(u.A,{lang:"ts",children:n.texts[21].value}),(0,e.jsxs)("h3",{id:"8-\u5B9E\u73B0useinterval",children:[(0,e.jsx)("a",{"aria-hidden":"true",tabIndex:"-1",href:"#8-\u5B9E\u73B0useinterval",children:(0,e.jsx)("span",{className:"icon icon-link"})}),"8. \u5B9E\u73B0useInterval"]}),(0,e.jsx)(u.A,{lang:"ts",children:n.texts[22].value}),(0,e.jsxs)("h3",{id:"9-sleep\u51FD\u6570",children:[(0,e.jsx)("a",{"aria-hidden":"true",tabIndex:"-1",href:"#9-sleep\u51FD\u6570",children:(0,e.jsx)("span",{className:"icon icon-link"})}),"9. sleep\u51FD\u6570"]}),(0,e.jsxs)("p",{children:[n.texts[23].value,(0,e.jsx)("strong",{children:n.texts[24].value}),n.texts[25].value]}),(0,e.jsx)(u.A,{lang:"ts",children:n.texts[26].value})]})})})})}s.default=i}),78490:(function(r,s,t){t.r(s);const a=[{value:"\u5B58\u50A8\u4E4B\u524D\u5B58\u7684\u503C\u3002",paraId:0,tocIndex:0},{value:`//  App.tsx
import { useState } from 'react';
import { usePrevious } from './hooks';

function App() {
  const [num, setNum] = useState(0);
  const previousNum = usePrevious<number>(num);
  return (
    <>
      <div>previousNum: {previousNum}</div>
      <div>curNum: {num}</div>
      <button onClick={() => setNum(num + 1)}>+</button>
      <button onClick={() => setNum(num - 1)}>-</button>
    </>
  );
}

export default App;

// usePrevious.ts
import { useEffect, useRef } from 'react';

export function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T>();

  useEffect(() => {
    ref.current = value;
  }, [value]); // \u6E32\u67D3\u540E\u518D\u6267\u884C\uFF0C\u66F4\u6539\u540E\u7684\u503C\u4F1A\u5B58\u5230ref.current\uFF0C\u4E0B\u6B21\u518D\u6E32\u67D3

  return ref.current; // \u4E00\u8FDB\u6765\u5148\u6E32\u67D3\u4E86\u4E4B\u524D\u5B58\u7684\u503C 
};
`,paraId:1,tocIndex:0},{value:"\u5373\u9632\u6296\u529F\u80FD\uFF0C\u5728\u4E8B\u4EF6\u88AB\u89E6\u53D1 ",paraId:2,tocIndex:1},{value:"n",paraId:2,tocIndex:1},{value:" \u79D2\u540E\u518D\u6267\u884C\u56DE\u8C03\uFF0C\u5982\u679C\u5728\u8FD9 ",paraId:2,tocIndex:1},{value:"n",paraId:2,tocIndex:1},{value:" \u79D2\u5185\u53C8\u88AB\u89E6\u53D1\uFF0C\u5219\u91CD\u65B0\u8BA1\u65F6\u3002",paraId:2,tocIndex:1},{value:`//  App.tsx
import { useState } from 'react';
import { useDebounce } from './hooks';

function App() {
  const [num, setNum] = useState(0);
  const debounceNum = useDebounce(num, 1000);
  return (
    <>
      <div>debounceNum: {debounceNum}</div>
      <div>curNum: {num}</div>
      <button onClick={() => setNum(num + 1)}>+</button>
      <button onClick={() => setNum(num - 1)}>-</button>
    </>
  );
}

export default App;

// useDebounce.ts
import { useState, useEffect, useRef } from 'react';

export function useDebounce<T>(value: T, delay?: number): T | undefined {
  const [state, setState] = useState(value);
  const ref = useRef<number>();

  // \u503C\u66F4\u6539\u540E\uFF0C\u6E05\u9664\u4E4B\u524D\u7684\u5B9A\u65F6\u5668\uFF0C\u91CD\u65B0\u8BA1\u65F6
  useEffect(() => {
    clearTimeout(ref.current);
    ref.current = setTimeout(() => setState(value), delay);
  }, [value]);

  return state;
}
`,paraId:3,tocIndex:1},{value:"\u5373\u8282\u6D41\u529F\u80FD\uFF0C\u5728\u89C4\u5B9A\u7684\u5355\u4F4D\u65F6\u95F4\u5185\uFF0C\u53EA\u89E6\u53D1\u4E00\u6B21\u4E8B\u4EF6\u7684\u56DE\u8C03\u51FD\u6570\u3002",paraId:4,tocIndex:2},{value:`//  App.tsx
import { useState } from 'react';
import { useThrottle } from './hooks';

function App() {
  const [num, setNum] = useState(0);
  const throttleNum = useThrottle(num, 1000);
  return (
    <>
      <div>throttleNum: {throttleNum}</div>
      <div>curNum: {num}</div>
      <button onClick={() => setNum(num + 1)}>+</button>
      <button onClick={() => setNum(num - 1)}>-</button>
    </>
  );
}

export default App;

// useThrottle.ts
import { useState, useEffect, useRef} from 'react';

export function useThrottle<T>(value: T, delay: number): T | undefined {
  const [state, setState] = useState(value);
  const ref = useRef(Date.now());

  useEffect(() => {
    const now = Date.now();
    if(now - ref.current >= delay) {
      setState(value);
      ref.current = now;
    }
  }, [value]);

  return state;
}
`,paraId:5,tocIndex:2},{value:"\u901A\u8FC7",paraId:6,tocIndex:3},{value:"ref",paraId:6,tocIndex:3},{value:"\u5B58\u50A8\u4E00\u4E2A\u5168\u5C40\u53D8\u91CF\uFF0C\u5728\u591A\u6B21\u6E32\u67D3\u4E4B\u95F4\u5171\u4EAB\u6570\u636E\u3002",paraId:6,tocIndex:3},{value:`import { useRef } from 'react';
export function useLatest<T>(value: T) {
  const ref = useRef<T>(value);
  ref.current = value;
  return ref;
}
`,paraId:7,tocIndex:3},{value:"\u7EC4\u4EF6\u5378\u8F7D\u6267\u884C\u7684",paraId:8,tocIndex:4},{value:"hook",paraId:8,tocIndex:4},{value:"\u3002",paraId:8,tocIndex:4},{value:`import { useEffect } from 'react';
import { useLatest } from './hooks';

export function useUnmount(fn: () => void) {
  const fnRef = useLatest(fn);
  useEffect(() => () => {
      fnRef.current();
  }, []);
}
`,paraId:9,tocIndex:4},{value:"\u5F3A\u5236\u7EC4\u4EF6\u91CD\u65B0\u6E32\u67D3\u3002",paraId:10,tocIndex:5},{value:`import { useRef, useState } from 'react';

export function useUpdate() {
  const [, setFlag] = useState(0);
  return () => setFlag((prev) => prev + 1);
}
`,paraId:11,tocIndex:5},{value:"\u5373\u70B9\u51FB\u76EE\u6807\u5143\u7D20\u4E0D\u89E6\u53D1\u56DE\u8C03\u51FD\u6570\uFF0C\u70B9\u51FB\u5916\u90E8\u89E6\u53D1\u56DE\u8C03\u51FD\u6570\u3002",paraId:12,tocIndex:6},{value:`import { useRef } from 'react';
import { useClickAway } from './hooks';

function App() {
  const ref = useRef();
  const handleClick = () => {
    console.log('\u88AB\u70B9\u51FB\u4E86');
  }
  useClickAway(ref, handleClick);
  return (
    <>
      <div ref={ref}  style={{ width: '200px', height: '200px', background: 'red'}}>
        \u70B9\u51FB\u6211\u4E0D\u89E6\u53D1\u4E8B\u4EF6
        <div style={{ width: '100px', height: '100px', background: 'blue' }}>
          \u70B9\u51FB\u6211\u4E0D\u89E6\u53D1\u4E8B\u4EF6
        </div>
      </div>
    </>
  );
}

export default App;

export function useClickAway (ref: any, callback: any){
    useEffect(() => {
        const handleClickAway = (event: MouseEvent) => {
            if (ref.current && !ref.current.contains(event.target)) {
                callback();
            }
        }
        document.addEventListener("click", handleClickAway)
        return () => {
            document.removeEventListener("click", handleClickAway)
        }
      })
    }

`,paraId:13,tocIndex:6},{value:`import { useEffect, useRef } from 'react';
import { useLatest } from './hooks';

export function useInterval(fn: () => void, delay: number | null) {
  const fnRef = useLatest(fn);
  useEffect(() => {
    if (delay === null) return;
    const timer = setInterval(() => {
      fnRef.current();
    }, delay);
    return () => {
      clearInterval(timer);
    };
  }, [delay]);
}
`,paraId:14,tocIndex:7},{value:"\u7761\u7720 ",paraId:15,tocIndex:8},{value:"n",paraId:15,tocIndex:8},{value:" \u79D2\u3002",paraId:15,tocIndex:8},{value:`export function sleep(delay: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, delay);
  });
}
`,paraId:16,tocIndex:8}];t.d(s,["texts",0,a])})}]);
