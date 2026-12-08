"use strict";(self.webpackChunkanima=self.webpackChunkanima||[]).push([[6529],{77748:(function(I,a,e){e.r(a);const d=[{value:"\u6709\u751F\u547D\u5468\u671F\u51FD\u6570\u3002",paraId:0,tocIndex:1},{value:"\u9700\u8981\u8BBF\u95EE",paraId:0,tocIndex:1},{value:"this",paraId:0,tocIndex:1},{value:"\uFF0C\u5B50\u7EC4\u4EF6\u4E2D",paraId:0,tocIndex:1},{value:"props",paraId:0,tocIndex:1},{value:"\u548C",paraId:0,tocIndex:1},{value:"state",paraId:0,tocIndex:1},{value:"\u4F1A\u968F\u7740",paraId:0,tocIndex:1},{value:"this",paraId:0,tocIndex:1},{value:"\u7684\u6539\u53D8\u53EF\u80FD\u4F1A\u53D6\u5230\u4E0D\u60F3\u8981\u7684\u5185\u5BB9\u3002",paraId:0,tocIndex:1},{value:"\u76F8\u4E92\u5173\u8054\u7684\u903B\u8F91\u88AB\u62C6\u5206\u5230\u4E0D\u540C\u7684\u751F\u547D\u5468\u671F\u4E2D\uFF0C\u5BFC\u81F4\u903B\u8F91\u5206\u6563\uFF0C\u96BE\u4EE5\u7EF4\u62A4\u3002",paraId:0,tocIndex:1},{value:"\u903B\u8F91\u590D\u7528\u9700\u8981\u901A\u8FC7\u9AD8\u9636\u7EC4\u4EF6\u6216\u8005",paraId:0,tocIndex:1},{value:"render props",paraId:0,tocIndex:1},{value:"\uFF0C\u4EE3\u7801\u590D\u6742\u5EA6\u589E\u52A0\u3002",paraId:0,tocIndex:1},{value:"\u9762\u5411\u5BF9\u8C61\u7F16\u7A0B\u3002",paraId:0,tocIndex:1},{value:"\u65E0\u751F\u547D\u5468\u671F\u51FD\u6570\uFF0C\u4F46\u662F\u53EF\u4EE5\u901A\u8FC7",paraId:1,tocIndex:2},{value:"hooks",paraId:1,tocIndex:2},{value:"\u6A21\u62DF\u3002",paraId:1,tocIndex:2},{value:"\u65E0",paraId:1,tocIndex:2},{value:"this",paraId:1,tocIndex:2},{value:"\u6307\u5411\u7684\u56F0\u6270\u3002",paraId:1,tocIndex:2},{value:"\u76F8\u4E92\u5173\u8054\u7684\u903B\u8F91\u53EF\u4EE5\u653E\u5728\u4E00\u4E2A\u51FD\u6570\u4E2D\uFF0C\u4EE3\u7801\u66F4\u7B80\u6D01\uFF0C\u4E14\u53EF\u4EE5\u62C6\u5206\u6210\u591A\u4E2A\u51FD\u6570\u590D\u7528\u3002",paraId:1,tocIndex:2},{value:"\u903B\u8F91\u590D\u7528\u53EF\u4EE5\u901A\u8FC7\u81EA\u5B9A\u4E49",paraId:1,tocIndex:2},{value:"hooks",paraId:1,tocIndex:2},{value:"\u5B9E\u73B0\uFF0C\u4EE3\u7801\u66F4\u7B80\u6D01\u3002",paraId:1,tocIndex:2},{value:"\u51FD\u6570\u5F0F\u7F16\u7A0B\u3002",paraId:1,tocIndex:2},{value:"\u901A\u8FC7 ",paraId:2,tocIndex:4},{value:"props",paraId:2,tocIndex:4},{value:" \u9010\u7EA7\u4F20\u9012\u6570\u636E\u3002(\u4E0D\u63A8\u8350)",paraId:2,tocIndex:4},{value:"\u4F7F\u7528 ",paraId:2,tocIndex:4},{value:"useContext",paraId:2,tocIndex:4},{value:" \u94A9\u5B50\uFF0C\u53EF\u4EE5\u5728\u7EC4\u4EF6\u6811\u4E2D\u5171\u4EAB\u72B6\u6001\uFF0C\u800C\u4E0D\u5FC5\u9010\u7EA7\u4F20\u9012 ",paraId:2,tocIndex:4},{value:"props",paraId:2,tocIndex:4},{value:"\u3002",paraId:2,tocIndex:4},{value:"\u4F7F\u7528\u72B6\u6001\u7BA1\u7406\u5E93\uFF08\u5982",paraId:2,tocIndex:4},{value:"Redux",paraId:2,tocIndex:4},{value:"\u7B49\uFF09\u6765\u5B9E\u73B0\u8DE8\u7EC4\u4EF6\u901A\u4FE1\u3002",paraId:2,tocIndex:4},{value:"\u901A\u8FC7",paraId:3,tocIndex:5},{value:"props",paraId:3,tocIndex:5},{value:" + ",paraId:3,tocIndex:5},{value:"\u56DE\u8C03",paraId:3,tocIndex:5},{value:"\u7684\u65B9\u5F0F\uFF0C\u5C06\u6570\u636E\u4ECE\u5B50\u7EC4\u4EF6\u4F20\u9012\u5230\u7236\u7EC4\u4EF6\u3002",paraId:3,tocIndex:5},{value:"\u901A\u8FC7",paraId:3,tocIndex:5},{value:"useImperativeHandle",paraId:3,tocIndex:5},{value:"\u94A9\u5B50\uFF0C\u5C06\u5B50\u7EC4\u4EF6\u7684\u65B9\u6CD5\u66B4\u9732\u7ED9\u7236\u7EC4\u4EF6\u3002",paraId:3,tocIndex:5},{value:`import { useRef } from 'react';

// parent
const parent = () => {
    const childRef = useRef();
    const doSomething = () => {
        childRef?.current?.doSomethingFromChild();
    }
    return (
        <Child ref={childRef} />
    )
}

import { forwardRef, useImperativeHandle } from 'react';
// child
const child = forwardRef((props, ref) => {
    const doSomething = () => {
       // ...
    }
    useImperativeHandle(
      ref,
      () => ({
        doSomethingFromChild: () => doSomething(),
      }),
      [doSomething]
    );
})

`,paraId:4,tocIndex:5},{value:"\u4F7F\u7528\u72B6\u6001\u7BA1\u7406\u5E93\uFF08\u5982",paraId:5,tocIndex:5},{value:"Redux",paraId:5,tocIndex:5},{value:"\u7B49\uFF09\u6765\u5B9E\u73B0\u8DE8\u7EC4\u4EF6\u901A\u4FE1\u3002",paraId:5,tocIndex:5},{value:"\u5C06\u5171\u4EAB\u7684\u6570\u636E\u63D0\u5347\u5230\u6700\u8FD1\u7684\u516C\u5171\u7236\u7EC4\u4EF6\u4E2D\uFF0C\u901A\u8FC7 ",paraId:6,tocIndex:6},{value:"props",paraId:6,tocIndex:6},{value:" \u4F20\u9012\u6570\u636E\u3002",paraId:6,tocIndex:6},{value:"\u4F7F\u7528 ",paraId:6,tocIndex:6},{value:"useContext",paraId:6,tocIndex:6},{value:" \u94A9\u5B50\uFF0C\u53EF\u4EE5\u5728\u7EC4\u4EF6\u6811\u4E2D\u5171\u4EAB\u72B6\u6001\uFF0C\u800C\u4E0D\u5FC5\u9010\u7EA7\u4F20\u9012 ",paraId:6,tocIndex:6},{value:"props",paraId:6,tocIndex:6},{value:"\u3002",paraId:6,tocIndex:6},{value:"\u4F7F\u7528\u72B6\u6001\u7BA1\u7406\u5E93\uFF08\u5982",paraId:6,tocIndex:6},{value:"Redux",paraId:6,tocIndex:6},{value:"\u7B49\uFF09\u6765\u5B9E\u73B0\u8DE8\u7EC4\u4EF6\u901A\u4FE1\u3002",paraId:6,tocIndex:6},{value:"\u53D1\u5E03\u8BA2\u9605\u6A21\u5F0F\uFF0C\u53D1\u5E03\u8005\u53D1\u5E03\u4E8B\u4EF6\uFF0C\u8BA2\u9605\u8005\u76D1\u542C\u4E8B\u4EF6\u3002",paraId:7,tocIndex:7},{value:"\u56E0\u4E3A",paraId:8,tocIndex:8},{value:"React",paraId:8,tocIndex:8},{value:"\u5728\u6E32\u67D3\u65F6\uFF0C\u4F1A\u6309\u7167\u51FD\u6570\u5B9A\u4E49\u7684\u987A\u5E8F\u6267\u884C",paraId:8,tocIndex:8},{value:"hooks",paraId:8,tocIndex:8},{value:"\uFF0C\u5E76\u4E14\u6BCF\u4E2A",paraId:8,tocIndex:8},{value:"hook",paraId:8,tocIndex:8},{value:"\u7684\u6267\u884C\u90FD\u4F1A\u4EA7\u751F\u4E00\u4E2A",paraId:8,tocIndex:8},{value:"hook",paraId:8,tocIndex:8},{value:"\u5BF9\u8C61\uFF0C\u4EE5\u94FE\u8868\u7684\u5F62\u5F0F\u4E0A\u7ED1\u5B9A\u5728",paraId:8,tocIndex:8},{value:"Fiber",paraId:8,tocIndex:8},{value:"\u8282\u70B9\u7684",paraId:8,tocIndex:8},{value:"memoizedState",paraId:8,tocIndex:8},{value:"\u4E0A\u3002",paraId:8,tocIndex:8},{value:"\u5982\u679C\u5C06",paraId:9,tocIndex:8},{value:"hooks",paraId:9,tocIndex:8},{value:"\u5199\u5728\u6761\u4EF6\u8BED\u53E5\u4E2D\uFF0C\u6709\u53EF\u80FD\u5BFC\u81F42\u6B21\u6E32\u67D3\u65F6",paraId:9,tocIndex:8},{value:"hook",paraId:9,tocIndex:8},{value:"\u662F\u5426\u6267\u884C\u4E0D\u4E00\u81F4(\u6BD4\u5982\u524D\u4E00\u6B21\u8C03\u7528\u4E86\u67D0\u4E2A",paraId:9,tocIndex:8},{value:"hook",paraId:9,tocIndex:8},{value:"\uFF0C\u540E\u4E00\u6B21\u4E0D\u8C03\u7528)\uFF0C\u4ECE\u800C\u4F7F",paraId:9,tocIndex:8},{value:"memoizedState",paraId:9,tocIndex:8},{value:"\u4E0A",paraId:9,tocIndex:8},{value:"hook",paraId:9,tocIndex:8},{value:"\u5BF9\u8C61\u7684\u987A\u5E8F\u4E0D\u4E00\u81F4\uFF0C\u5BFC\u81F4",paraId:9,tocIndex:8},{value:"React",paraId:9,tocIndex:8},{value:"\u65E0\u6CD5\u6B63\u786E\u5730\u8FFD\u8E2A",paraId:9,tocIndex:8},{value:"hooks",paraId:9,tocIndex:8},{value:"\u7684\u8C03\u7528\u987A\u5E8F\uFF0C\u5F15\u53D1\u9519\u8BEF\u548C\u4E0D\u53EF\u9884\u6D4B\u7684\u884C\u4E3A\u3002",paraId:9,tocIndex:8},{value:"\u9AD8\u9636\u7EC4\u4EF6",paraId:10,tocIndex:10},{value:"\uFF08",paraId:10,tocIndex:10},{value:"HOC",paraId:10,tocIndex:10},{value:"\uFF09\u662F ",paraId:10,tocIndex:10},{value:"React",paraId:10,tocIndex:10},{value:" \u4E2D\u7528\u4E8E",paraId:10,tocIndex:10},{value:"\u590D\u7528\u7EC4\u4EF6\u903B\u8F91",paraId:10,tocIndex:10},{value:"\u7684\u4E00\u79CD\u9AD8\u7EA7\u6280\u5DE7\uFF0C\u5B83",paraId:10,tocIndex:10},{value:"\u63A5\u53D7\u4E00\u4E2A\u7EC4\u4EF6\u5E76\u8FD4\u56DE\u4E00\u4E2A\u65B0\u7684\u7EC4\u4EF6",paraId:10,tocIndex:10},{value:"\u3002",paraId:10,tocIndex:10},{value:"HOC",paraId:11,tocIndex:10},{value:" \u53EF\u4EE5\u7528\u4E8E",paraId:11,tocIndex:10},{value:"\u4EE3\u7801\u590D\u7528\u3001\u903B\u8F91\u62BD\u8C61\uFF0C\u6E32\u67D3\u52AB\u6301",paraId:11,tocIndex:10},{value:"\u3002",paraId:11,tocIndex:10},{value:`function withExtraProps(WrappedComponent) {
  return function WithExtraProps(props) {
    const extraProps = {
      extra: 'extra props'
    };
    return <WrappedComponent {...props} {...extraProps} />;
  };
}
const ComponentWithExtraProps = withExtraProps(Component);
`,paraId:12,tocIndex:10},{value:"\u4F18\u70B9\uFF1A\u4EE3\u7801\u590D\u7528\u3001\u903B\u8F91\u62BD\u8C61\u3001",paraId:13,tocIndex:10},{value:"\u7F3A\u70B9\uFF1A\u5D4C\u5957\u5730\u72F1\u3001",paraId:13,tocIndex:10},{value:"props",paraId:13,tocIndex:10},{value:"\u547D\u540D\u51B2\u7A81\u3001",paraId:13,tocIndex:10},{value:"refs",paraId:13,tocIndex:10},{value:"\u65E0\u6CD5\u900F\u4F20\u3002",paraId:13,tocIndex:10},{value:"render props",paraId:14,tocIndex:11},{value:"\u662F\u4E00\u79CD\u5728 ",paraId:14,tocIndex:11},{value:"React",paraId:14,tocIndex:11},{value:" \u7EC4\u4EF6\u4E4B\u95F4",paraId:14,tocIndex:11},{value:"\u5171\u4EAB\u4EE3\u7801",paraId:14,tocIndex:11},{value:"\u7684\u6280\u672F\uFF0C\u5B83\u5141\u8BB8\u4E00\u4E2A\u7EC4\u4EF6",paraId:14,tocIndex:11},{value:"\u901A\u8FC7 ",paraId:14,tocIndex:11},{value:"props",paraId:14,tocIndex:11},{value:" \u63A5\u6536\u4E00\u4E2A\u8FD4\u56DE",paraId:14,tocIndex:11},{value:"React",paraId:14,tocIndex:11},{value:"\u5143\u7D20\u7684\u51FD\u6570",paraId:14,tocIndex:11},{value:"\uFF0C\u5E76\u5728\u6E32\u67D3\u65F6\u8C03\u7528\u8BE5\u51FD\u6570\u3002",paraId:14,tocIndex:11},{value:`class Cat extends React.Component {
  state = {
    name: 'Kitty'
  }
  render() {
    const { render} = this.props;
    const { name } = this.state;
    return <div>{render(name)}</div>;
  }
}

function App() {
  return (
    <Cat render={name => <div>Hello, {name}!</div>} />
  );
}
`,paraId:15,tocIndex:11},{value:"\u4F18\u70B9\uFF1A\u6570\u636E\u5171\u4EAB\u3001\u4EE3\u7801\u590D\u7528\uFF0C\u5C06\u7EC4\u4EF6\u5185\u7684",paraId:16,tocIndex:11},{value:"state",paraId:16,tocIndex:11},{value:"\u4F5C\u4E3A",paraId:16,tocIndex:11},{value:"props",paraId:16,tocIndex:11},{value:"\u4F20\u9012\u7ED9\u8C03\u7528\u8005\uFF0C\u5C06\u6E32\u67D3\u903B\u8F91\u4EA4\u7ED9\u8C03\u7528\u8005\u3002",paraId:16,tocIndex:11},{value:"\u7F3A\u70B9\uFF1A\u65E0\u6CD5\u5728 ",paraId:16,tocIndex:11},{value:"return",paraId:16,tocIndex:11},{value:" \u8BED\u53E5\u5916\u8BBF\u95EE\u6570\u636E\u3001\u5D4C\u5957\u5199\u6CD5\u4E0D\u591F\u4F18\u96C5\u3002",paraId:16,tocIndex:11},{value:"React Hooks",paraId:17,tocIndex:12},{value:" \u662F",paraId:17,tocIndex:12},{value:"React 16.8",paraId:17,tocIndex:12},{value:"\u5F15\u5165\u7684\u65B0\u7279\u6027\uFF0C\u5B83\u5141\u8BB8\u4F60\u5728\u4E0D\u7F16\u5199\u7C7B\u7EC4\u4EF6\u7684\u60C5\u51B5\u4E0B\u4F7F\u7528\u72B6\u6001\u548C\u5176\u4ED6 ",paraId:17,tocIndex:12},{value:"React",paraId:17,tocIndex:12},{value:" \u7279\u6027\u3002",paraId:17,tocIndex:12},{value:"React Hooks",paraId:17,tocIndex:12},{value:" \u53EF\u4EE5\u7528\u4E8E\u4EE3\u7801\u590D\u7528\u3001\u903B\u8F91\u62BD\u8C61\u548C\u72B6\u6001\u7BA1\u7406\u3002",paraId:17,tocIndex:12},{value:`import React, { useState } from 'react';

function useCounter() {
  const [count, setCount] = useState(0);
  const increment = () => setCount(count + 1);
  return { count, increment };
}

function Counter() {
  const { count, increment } = useCounter();
  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={increment}>
        Click me
      </button>
    </div>
  )
}
`,paraId:18,tocIndex:12},{value:"\u4F18\u70B9\uFF1A",paraId:19,tocIndex:12},{value:"\u4EE3\u7801\u7B80\u6D01\u3001\u903B\u8F91\u590D\u7528\u3001\u65E0\u9700\u5D4C\u5957\u3001\u65E0\u9700",paraId:19,tocIndex:12},{value:"this",paraId:19,tocIndex:12},{value:"\u6307\u5411\u7684\u56F0\u6270\u3002",paraId:19,tocIndex:12},{value:"\u7F3A\u70B9\uFF1A",paraId:19,tocIndex:12},{value:"React Hooks",paraId:19,tocIndex:12},{value:" \u53EA\u80FD\u5728\u51FD\u6570\u7EC4\u4EF6\u7684\u9876\u5C42\u8C03\u7528\uFF0C\u4E0D\u80FD\u5728\u5FAA\u73AF\u3001\u6761\u4EF6\u5224\u65AD\u6216\u5D4C\u5957\u51FD\u6570\u4E2D\u8C03\u7528\u3002",paraId:19,tocIndex:12},{value:"\u7531\u4E0A\u9762\u53EF\u4EE5\u770B\u51FA\uFF0C",paraId:20,tocIndex:12},{value:"React Hooks",paraId:20,tocIndex:12},{value:" \u662F\u5728 ",paraId:20,tocIndex:12},{value:"HOC",paraId:20,tocIndex:12},{value:" \u548C ",paraId:20,tocIndex:12},{value:"render props",paraId:20,tocIndex:12},{value:` \u7684\u57FA\u7840\u4E0A\uFF0C\u63D0\u4F9B\u4E86\u4E00\u79CD\u66F4\u7B80\u6D01\u3001\u66F4\u4F18\u96C5\u7684\u4EE3\u7801\u590D\u7528\u548C\u903B\u8F91\u62BD\u8C61\u7684\u65B9\u5F0F\u3002
\u5B83\u89E3\u51B3\u4E86\u4E86 `,paraId:20,tocIndex:12},{value:"HOC",paraId:20,tocIndex:12},{value:" \u7684",paraId:20,tocIndex:12},{value:"props",paraId:20,tocIndex:12},{value:"\u91CD\u540D\u95EE\u9898\u548C ",paraId:20,tocIndex:12},{value:"render props",paraId:20,tocIndex:12},{value:" \u7684\u5D4C\u5957\u5730\u57DF\u7684\u95EE\u9898\uFF0C\u4F7F\u5F97\u4EE3\u7801\u66F4\u52A0\u7B80\u6D01\u548C\u6613\u4E8E\u7EF4\u62A4\u3002",paraId:20,tocIndex:12},{value:"React Portals",paraId:21,tocIndex:13},{value:" \u662F\u4E00\u79CD",paraId:21,tocIndex:13},{value:"\u5C06\u5B50\u7EC4\u4EF6\u6E32\u67D3\u5230\u5B58\u5728\u4E8E\u7236\u7EC4\u4EF6\u4EE5\u5916\u7684 ",paraId:21,tocIndex:13},{value:"DOM",paraId:21,tocIndex:13},{value:" \u8282\u70B9\u4E2D",paraId:21,tocIndex:13},{value:"\u7684\u6280\u672F\u3002\u4F8B\u5982\u6A21\u6001\u6846\u3001\u4E0B\u62C9\u83DC\u5355\u7B49\u3002",paraId:21,tocIndex:13},{value:`ReactDOM.createPortal(child, container)
`,paraId:22,tocIndex:13},{value:"child",paraId:23,tocIndex:13},{value:"\uFF1A\u4EFB\u4F55\u53EF\u6E32\u67D3\u7684 ",paraId:23,tocIndex:13},{value:"React",paraId:23,tocIndex:13},{value:" \u5B50\u5143\u7D20\u3002",paraId:23,tocIndex:13},{value:"container",paraId:23,tocIndex:13},{value:"\uFF1A\u4E00\u4E2A ",paraId:23,tocIndex:13},{value:"DOM",paraId:23,tocIndex:13},{value:" \u5143\u7D20\u3002",paraId:23,tocIndex:13},{value:`import React from 'react';
import ReactDOM from 'react-dom';

function Modal({ children }) {
  return ReactDOM.createPortal(
    children,
    document.getElementById('modal-root')
  );
}

function App() {
  return (
    <div>
      <h1>App</h1>
      <Modal>
        <h2>Modal</h2>
      </Modal>
    </div>
  );
}
`,paraId:24,tocIndex:13},{value:"setState",paraId:25,tocIndex:14},{value:" \u9ED8\u8BA4\u662F",paraId:25,tocIndex:14},{value:"\u5F02\u6B65",paraId:25,tocIndex:14},{value:"\u7684\uFF0C\u4F46\u5B83\u7684\u884C\u4E3A\u5728\u4E0D\u540C\u7684\u573A\u666F\u4E0B\u53EF\u80FD\u4F1A\u6709\u6240\u4E0D\u540C\u3002",paraId:25,tocIndex:14},{value:"\u5728\u6E90\u7801\u4E2D\uFF0C\u901A\u8FC7 ",paraId:26,tocIndex:14},{value:"isBatchingUpdates",paraId:26,tocIndex:14},{value:" \u6765\u5224\u65AD",paraId:26,tocIndex:14},{value:"setState",paraId:26,tocIndex:14},{value:" \u662F\u5148\u5B58\u8FDB ",paraId:26,tocIndex:14},{value:"state",paraId:26,tocIndex:14},{value:" \u961F\u5217\u8FD8\u662F\u76F4\u63A5\u66F4\u65B0\uFF0C\u5982\u679C\u503C\u4E3A ",paraId:26,tocIndex:14},{value:"true",paraId:26,tocIndex:14},{value:" \u5219\u6267\u884C\u5F02\u6B65\u64CD\u4F5C\uFF0C\u4E3A ",paraId:26,tocIndex:14},{value:"false",paraId:26,tocIndex:14},{value:" \u5219\u76F4\u63A5\u540C\u6B65\u66F4\u65B0\u3002",paraId:26,tocIndex:14},{value:"\u5F02\u6B65\uFF1A\u5728",paraId:27,tocIndex:14},{value:"React",paraId:27,tocIndex:14},{value:"\u751F\u547D\u5468\u671F\u4E8B\u4EF6\u548C\u5408\u6210\u4E8B\u4EF6",paraId:27,tocIndex:14},{value:"\u4E2D\uFF0C\u90FD\u4F1A\u8D70",paraId:27,tocIndex:14},{value:"\u5408\u5E76\u64CD\u4F5C",paraId:27,tocIndex:14},{value:"\uFF0C",paraId:27,tocIndex:14},{value:"\u5EF6\u8FDF\u66F4\u65B0",paraId:27,tocIndex:14},{value:"\u7684\u7B56\u7565\u3002(\u5728",paraId:27,tocIndex:14},{value:"React",paraId:27,tocIndex:14},{value:"\u53EF\u4EE5\u63A7\u5236\u7684\u5730\u65B9)",paraId:27,tocIndex:14},{value:"\u540C\u6B65\uFF1A\u5728",paraId:28,tocIndex:14},{value:"addEventListener",paraId:28,tocIndex:14},{value:"\u3001",paraId:28,tocIndex:14},{value:"setTimeout",paraId:28,tocIndex:14},{value:"\u3001",paraId:28,tocIndex:14},{value:"setInterval",paraId:28,tocIndex:14},{value:"\u7B49",paraId:28,tocIndex:14},{value:"\u539F\u751F\u4E8B\u4EF6",paraId:28,tocIndex:14},{value:"\u4E2D\uFF0C",paraId:28,tocIndex:14},{value:"\u4E0D\u4F1A\u8D70\u5408\u5E76\u64CD\u4F5C\uFF0C\u4F1A\u540C\u6B65\u66F4\u65B0",paraId:28,tocIndex:14},{value:"\u3002(\u5728",paraId:28,tocIndex:14},{value:"React",paraId:28,tocIndex:14},{value:"\u65E0\u6CD5\u63A7\u5236\u7684\u5730\u65B9)",paraId:28,tocIndex:14},{value:"\u5F53\u6211\u4EEC\u8C03\u7528",paraId:29,tocIndex:15},{value:"setState",paraId:29,tocIndex:15},{value:"\u65F6\uFF0C\u7EC4\u4EF6\u7684",paraId:29,tocIndex:15},{value:"state",paraId:29,tocIndex:15},{value:"\u4E0D\u4F1A\u7ACB\u5373\u66F4\u65B0\uFF0C\u800C\u662F\u5C06\u9700\u8981\u4FEE\u6539\u7684",paraId:29,tocIndex:15},{value:"state",paraId:29,tocIndex:15},{value:"\u653E\u5165\u4E00\u4E2A\u961F\u5217\u4E2D\uFF0C\u5408\u5E76\u591A\u6B21\u8C03\u7528\uFF0C\u5E76\u5728\u5408\u9002\u7684\u65F6\u673A\u6279\u91CF\u66F4\u65B0",paraId:29,tocIndex:15},{value:"state",paraId:29,tocIndex:15},{value:"\uFF0C\u4EE5\u51CF\u5C11\u4E0D\u5FC5\u8981\u7684\u6E32\u67D3\u548C\u6027\u80FD\u5F00\u9500\u3002",paraId:29,tocIndex:15},{value:`function setState(newState) {
  updateQueue.push(newState);
  if (!batchingStrategy.isBatchingUpdates) {
    batchingStrategy.batchedUpdates(flushUpdateQueue);
  }
}
`,paraId:30,tocIndex:15},{value:"(1)",paraId:31,tocIndex:17},{value:"get",paraId:31,tocIndex:17},{value:"\u4F20\u503C",paraId:31,tocIndex:17},{value:`// \u4F20\u5165\u7684URL: www.xxx.com/?id=123
this.props.location.search; // "?id=123"
// \u89E3\u6790\u540E\u5F97\u5230\u4E00\u4E2A\u5BF9\u8C61: { id: 123 }
queryString.parse(this.props.location.search);
`,paraId:32,tocIndex:17},{value:"(2)\u52A8\u6001\u8DEF\u7531\u4F20\u503C",paraId:33,tocIndex:17},{value:`// \u4F20\u5165\u7684URL: www.xxx.com/user/123
this.props.match.params.id; // "123"
`,paraId:34,tocIndex:17},{value:"(3)\u901A\u8FC7",paraId:35,tocIndex:17},{value:"query",paraId:35,tocIndex:17},{value:"\u6216",paraId:35,tocIndex:17},{value:"state",paraId:35,tocIndex:17},{value:"\u4F20\u503C",paraId:35,tocIndex:17},{value:`// {pathname:'/admin',query:'111',state:'222'};
this.props.location.query; // "111"
this.props.location.state; // "222"
`,paraId:36,tocIndex:17},{value:"(4)\u901A\u8FC7",paraId:37,tocIndex:17},{value:"hooks",paraId:37,tocIndex:17},{value:`import { useLocation } from 'react-router-dom';
let location = useLocation();
`,paraId:38,tocIndex:17},{value:"(1)\u901A\u8FC7",paraId:39,tocIndex:18},{value:"hooks",paraId:39,tocIndex:18},{value:`import { useHistory } from 'react-router-dom';
let history = useHistory();
`,paraId:40,tocIndex:18},{value:"(2)\u4F7F\u7528",paraId:41,tocIndex:18},{value:"this.props.history",paraId:41,tocIndex:18},{value:`this.props.history.push('/admin');
this.props.history.goBack();
`,paraId:42,tocIndex:18},{value:"connect",paraId:43,tocIndex:19},{value:" \u662F ",paraId:43,tocIndex:19},{value:"React-Redux",paraId:43,tocIndex:19},{value:" \u63D0\u4F9B\u7684\u4E00\u4E2A\u9AD8\u9636\u7EC4\u4EF6\uFF0C\u7528\u4E8E\u5C06 ",paraId:43,tocIndex:19},{value:"Redux",paraId:43,tocIndex:19},{value:" \u7684 ",paraId:43,tocIndex:19},{value:"state",paraId:43,tocIndex:19},{value:" \u548C ",paraId:43,tocIndex:19},{value:"dispatch",paraId:43,tocIndex:19},{value:" \u65B9\u6CD5\u4E0E ",paraId:43,tocIndex:19},{value:"React",paraId:43,tocIndex:19},{value:` \u7EC4\u4EF6\u8FDE\u63A5\u8D77\u6765\u3002
\u5B83\u63A5\u53D7\u4E24\u4E2A\u53C2\u6570\uFF1A`,paraId:43,tocIndex:19},{value:"mapStateToProps",paraId:43,tocIndex:19},{value:" \u548C ",paraId:43,tocIndex:19},{value:"mapDispatchToProps",paraId:43,tocIndex:19},{value:"\uFF0C\u5206\u522B\u7528\u4E8E\u5C06 ",paraId:43,tocIndex:19},{value:"Redux",paraId:43,tocIndex:19},{value:" \u7684 ",paraId:43,tocIndex:19},{value:"state",paraId:43,tocIndex:19},{value:" \u548C ",paraId:43,tocIndex:19},{value:"dispatch",paraId:43,tocIndex:19},{value:" \u65B9\u6CD5\u6620\u5C04\u5230\u7EC4\u4EF6\u7684 ",paraId:43,tocIndex:19},{value:"props",paraId:43,tocIndex:19},{value:" \u4E0A\u3002",paraId:43,tocIndex:19},{value:"connect",paraId:44,tocIndex:20},{value:" \u901A\u8FC7",paraId:44,tocIndex:20},{value:"context",paraId:44,tocIndex:20},{value:"\u83B7\u53D6",paraId:44,tocIndex:20},{value:"Provider",paraId:44,tocIndex:20},{value:"\u4E2D\u7684",paraId:44,tocIndex:20},{value:"store",paraId:44,tocIndex:20},{value:"\uFF0C\u901A\u8FC7",paraId:44,tocIndex:20},{value:"store.getState()",paraId:44,tocIndex:20},{value:" \u83B7\u53D6\u6574\u4E2A",paraId:44,tocIndex:20},{value:"store tree",paraId:44,tocIndex:20},{value:"\u4E0A\u6240\u6709",paraId:44,tocIndex:20},{value:"state",paraId:44,tocIndex:20},{value:"\u3002",paraId:44,tocIndex:20},{value:"\u5C06",paraId:45,tocIndex:21},{value:"state",paraId:45,tocIndex:21},{value:"\u548C",paraId:45,tocIndex:21},{value:"action",paraId:45,tocIndex:21},{value:"\u901A\u8FC7",paraId:45,tocIndex:21},{value:"props",paraId:45,tocIndex:21},{value:"\u7684\u65B9\u5F0F\u4F20\u5165\u5230\u539F\u7EC4\u4EF6\u5185\u90E8 ",paraId:45,tocIndex:21},{value:"wrapWithConnect",paraId:45,tocIndex:21},{value:" \u8FD4\u56DE\u2014\u4E2A ",paraId:45,tocIndex:21},{value:"ReactComponent",paraId:45,tocIndex:21},{value:"\u5BF9\u8C61",paraId:45,tocIndex:21},{value:"Connect",paraId:45,tocIndex:21},{value:"\uFF0C",paraId:45,tocIndex:21},{value:"Connect",paraId:45,tocIndex:21},{value:"\u91CD\u65B0",paraId:45,tocIndex:21},{value:"render",paraId:45,tocIndex:21},{value:" \u5916\u90E8\u4F20\u5165\u7684\u539F\u7EC4\u4EF6 ",paraId:45,tocIndex:21},{value:"WrappedComponent",paraId:45,tocIndex:21},{value:" \uFF0C\u5E76\u628A",paraId:45,tocIndex:21},{value:"connect",paraId:45,tocIndex:21},{value:"\u4E2D\u4F20\u5165\u7684 ",paraId:45,tocIndex:21},{value:"mapStateToProps",paraId:45,tocIndex:21},{value:"\uFF0C",paraId:45,tocIndex:21},{value:"mapDispatchToProps",paraId:45,tocIndex:21},{value:"\u4E0E\u7EC4\u4EF6\u4E0A\u539F\u6709\u7684 ",paraId:45,tocIndex:21},{value:"props",paraId:45,tocIndex:21},{value:"\u5408\u5E76\u540E\uFF0C\u901A\u8FC7\u5C5E\u6027\u7684\u65B9\u5F0F\u4F20\u7ED9",paraId:45,tocIndex:21},{value:"WrappedComponent",paraId:45,tocIndex:21},{value:"\u3002",paraId:45,tocIndex:21},{value:"connect",paraId:46,tocIndex:22},{value:"\u7F13\u5B58\u4E86",paraId:46,tocIndex:22},{value:"store tree",paraId:46,tocIndex:22},{value:"\u4E2D",paraId:46,tocIndex:22},{value:"state",paraId:46,tocIndex:22},{value:"\u7684\u72B6\u6001\uFF0C\u901A\u8FC7\u5F53\u524D",paraId:46,tocIndex:22},{value:"state",paraId:46,tocIndex:22},{value:"\u72B6\u6001\u548C\u53D8\u66F4\u524D",paraId:46,tocIndex:22},{value:"state",paraId:46,tocIndex:22},{value:"\u72B6\u6001\u8FDB\u884C\u6BD4\u8F83\uFF0C\u4ECE\u800C\u786E\u5B9A\u662F\u5426\u8C03\u7528",paraId:46,tocIndex:22},{value:"this.setState()",paraId:46,tocIndex:22},{value:"\u65B9\u6CD5\u89E6\u53D1",paraId:46,tocIndex:22},{value:"Connect",paraId:46,tocIndex:22},{value:"\u53CA\u5176\u5B50\u7EC4\u4EF6\u7684\u91CD\u65B0\u6E32\u67D3\u3002",paraId:46,tocIndex:22},{value:"\u5728",paraId:47,tocIndex:23},{value:"React",paraId:47,tocIndex:23},{value:"\u4E2D\uFF0C\u9875\u9762\u91CD\u65B0\u52A0\u8F7D\u65F6\uFF0C\u53EF\u4EE5\u901A\u8FC7\u4EE5\u4E0B\u51E0\u79CD\u65B9\u5F0F\u4FDD\u7559\u6570\u636E\uFF1A",paraId:47,tocIndex:23},{value:"\u3010\u672C\u5730\u5B58\u50A8\u3011: \u4F7F\u7528",paraId:48,tocIndex:23},{value:"localStorage",paraId:48,tocIndex:23},{value:"\u6216",paraId:48,tocIndex:23},{value:"sessionStorage",paraId:48,tocIndex:23},{value:"\uFF1A\u5C06\u9700\u8981\u4FDD\u7559\u7684\u6570\u636E\u5B58\u50A8\u5728\u6D4F\u89C8\u5668\u7684\u672C\u5730\u5B58\u50A8\u4E2D\uFF0C\u5F53\u9875\u9762\u91CD\u65B0\u52A0\u8F7D\u65F6\uFF0C\u53EF\u4EE5\u4ECE\u672C\u5730\u5B58\u50A8\u4E2D\u8BFB\u53D6\u6570\u636E\u3002",paraId:48,tocIndex:23},{value:"\u3010\u72B6\u6001\u7BA1\u7406\u5E93\u3011: \u4F7F\u7528",paraId:48,tocIndex:23},{value:"Redux",paraId:48,tocIndex:23},{value:"\u6216",paraId:48,tocIndex:23},{value:"MobX",paraId:48,tocIndex:23},{value:"\u7B49\u72B6\u6001\u7BA1\u7406\u5E93\uFF1A\u5C06\u9700\u8981\u4FDD\u7559\u7684\u6570\u636E\u5B58\u50A8\u5728\u5168\u5C40\u72B6\u6001\u4E2D\uFF0C\u5F53\u9875\u9762\u91CD\u65B0\u52A0\u8F7D\u65F6\uFF0C\u53EF\u4EE5\u4ECE\u5168\u5C40\u72B6\u6001\u4E2D\u8BFB\u53D6\u6570\u636E\u3002",paraId:48,tocIndex:23},{value:"\u3010",paraId:48,tocIndex:23},{value:"data.js",paraId:48,tocIndex:23},{value:"\u3011: \u4F7F\u7528",paraId:48,tocIndex:23},{value:"webpack",paraId:48,tocIndex:23},{value:"\u6784\u5EFA\u7684\u9879\u76EE\uFF0C\u53EF\u4EE5\u5EFA\u4E00\u4E2A\u6587\u4EF6\uFF0C",paraId:48,tocIndex:23},{value:"data.js",paraId:48,tocIndex:23},{value:"\uFF0C\u5C06\u6570\u636E\u4FDD\u5B58",paraId:48,tocIndex:23},{value:"data.js",paraId:48,tocIndex:23},{value:"\u4E2D\uFF0C\u8DF3\u8F6C\u9875\u9762\u540E\u83B7\u53D6\uFF1B",paraId:48,tocIndex:23},{value:"\u3010",paraId:48,tocIndex:23},{value:"history API",paraId:48,tocIndex:23},{value:"\u3011: ",paraId:48,tocIndex:23},{value:"History API",paraId:48,tocIndex:23},{value:" \u7684 ",paraId:48,tocIndex:23},{value:"pushState",paraId:48,tocIndex:23},{value:" \u51FD\u6570\u53EF\u4EE5\u7ED9\u5386\u53F2\u8BB0\u5F55\u5173\u8054\u4E00\u4E2A\u4EFB\u610F\u7684\u53EF\u5E8F\u5217\u5316 ",paraId:48,tocIndex:23},{value:"state",paraId:48,tocIndex:23},{value:"\uFF0C\u6240\u4EE5\u53EF\u4EE5\u5728\u8DEF\u7531 ",paraId:48,tocIndex:23},{value:"push",paraId:48,tocIndex:23},{value:" \u7684\u65F6\u5019\u5C06\u5F53\u524D\u9875\u9762\u7684\u4E00\u4E9B\u4FE1\u606F\u5B58\u5230 ",paraId:48,tocIndex:23},{value:"state",paraId:48,tocIndex:23},{value:" \u4E2D\uFF0C\u4E0B\u6B21\u8FD4\u56DE\u5230\u8FD9\u4E2A\u9875\u9762\u7684\u65F6\u5019\u5C31\u80FD\u4ECE ",paraId:48,tocIndex:23},{value:"state",paraId:48,tocIndex:23},{value:" \u91CC\u9762\u53D6\u51FA\u79BB\u5F00\u524D\u7684\u6570\u636E\u91CD\u65B0\u6E32\u67D3\u3002",paraId:48,tocIndex:23},{value:"\u3010",paraId:48,tocIndex:23},{value:"URL",paraId:48,tocIndex:23},{value:"\u3011\u5C06\u6570\u636E\u4FDD\u7559\u5728",paraId:48,tocIndex:23},{value:"url",paraId:48,tocIndex:23},{value:"\u4E0A\uFF0C\u91CD\u65B0\u52A0\u8F7D\u65F6\u4ECE",paraId:48,tocIndex:23},{value:"url",paraId:48,tocIndex:23},{value:"\u4E2D\u83B7\u53D6\u6570\u636E\uFF0C\u518D\u6E32\u67D3\u5230\u9875\u9762\u3002",paraId:48,tocIndex:23},{value:"ref",paraId:49,tocIndex:25},{value:" \u662F ",paraId:49,tocIndex:25},{value:"React",paraId:49,tocIndex:25},{value:" \u63D0\u4F9B\u7684\u4E00\u79CD\u65B9\u5F0F\uFF0C\u7528\u4E8E",paraId:49,tocIndex:25},{value:"\u8BBF\u95EE ",paraId:49,tocIndex:25},{value:"DOM",paraId:49,tocIndex:25},{value:" \u5143\u7D20\u6216\u7EC4\u4EF6\u5B9E\u4F8B",paraId:49,tocIndex:25},{value:"\u3002",paraId:49,tocIndex:25},{value:"ref",paraId:49,tocIndex:25},{value:" \u53EF\u4EE5\u901A\u8FC7 ",paraId:49,tocIndex:25},{value:"React.createRef()",paraId:49,tocIndex:25},{value:"\u6216\u662F",paraId:49,tocIndex:25},{value:"React.useRef()",paraId:49,tocIndex:25},{value:" \u521B\u5EFA\uFF0C\u7136\u540E\u901A\u8FC7 ",paraId:49,tocIndex:25},{value:"ref",paraId:49,tocIndex:25},{value:" \u5C5E\u6027\u5C06\u5176\u9644\u52A0\u5230\u5143\u7D20\u6216\u7EC4\u4EF6\u4E0A\u3002",paraId:49,tocIndex:25},{value:`import { createRef } from 'react';
class MyComponent extends React.Component {
  constructor(props) {
    super(props);
    this.myRef = createRef();
  }

  componentDidMount() {
    console.log(this.myRef.current); // \u8BBF\u95EE DOM \u5143\u7D20
  }

  render() {
    return <div ref={this.myRef}>Hello, world!</div>;
  }
}

import { useRef, useEffect } from 'react';
function MyComponent() {
  const myRef = useRef();
  useEffect(() => {
    console.log(myRef.current); // \u8BBF\u95EE DOM \u5143\u7D20
  }, []);
  return <div ref={myRef}>Hello, world!</div>;
}
`,paraId:50,tocIndex:25},{value:"forwardRef",paraId:51,tocIndex:26},{value:" \u662F ",paraId:51,tocIndex:26},{value:"React",paraId:51,tocIndex:26},{value:" \u63D0\u4F9B\u7684\u4E00\u79CD\u65B9\u5F0F\uFF0C\u7528\u4E8E",paraId:51,tocIndex:26},{value:"\u5C06 ",paraId:51,tocIndex:26},{value:"ref",paraId:51,tocIndex:26},{value:" \u4F20\u9012\u7ED9\u5B50\u7EC4\u4EF6",paraId:51,tocIndex:26},{value:"\u3002\u5728\u9ED8\u8BA4\u60C5\u51B5\u4E0B\uFF0C",paraId:51,tocIndex:26},{value:"ref",paraId:51,tocIndex:26},{value:" \u53EA\u80FD\u4F20\u9012\u7ED9 ",paraId:51,tocIndex:26},{value:"DOM",paraId:51,tocIndex:26},{value:" \u5143\u7D20\u6216\u7C7B\u7EC4\u4EF6\uFF0C\u4E0D\u80FD\u4F20\u9012\u7ED9\u51FD\u6570\u7EC4\u4EF6\u3002\u4F7F\u7528 ",paraId:51,tocIndex:26},{value:"forwardRef",paraId:51,tocIndex:26},{value:" \u53EF\u4EE5\u5C06 ",paraId:51,tocIndex:26},{value:"ref",paraId:51,tocIndex:26},{value:" \u4F20\u9012\u7ED9\u51FD\u6570\u7EC4\u4EF6\u3002",paraId:51,tocIndex:26},{value:`import { forwardRef, createRef } from 'react';
const MyComponent = forwardRef((props, ref) => {
  return <div ref={ref}>Hello, world!</div>;
});

class ParentComponent extends React.Component {
  constructor(props) {
    super(props);
    this.myRef = createRef();
  }

  componentDidMount() {
    console.log(this.myRef.current); // \u8BBF\u95EE DOM \u5143\u7D20
  }

  render() {
    return <MyComponent ref={this.myRef} />;
  }
}
`,paraId:52,tocIndex:26}];e.d(a,["texts",0,d])})}]);
