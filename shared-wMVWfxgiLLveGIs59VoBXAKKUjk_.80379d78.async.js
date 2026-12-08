"use strict";(self.webpackChunkanima=self.webpackChunkanima||[]).push([[1839],{67673:(function(n,e,a){a.r(e);const t=[{value:"Proxy",paraId:0,tocIndex:0},{value:" \u53EF\u4EE5\u7406\u89E3\u6210\uFF0C\u5728\u76EE\u6807\u5BF9\u8C61\u4E4B\u524D\u67B6\u8BBE\u4E00\u5C42\u201C\u62E6\u622A\u201D\uFF0C\u5916\u754C\u5BF9\u8BE5\u5BF9\u8C61\u7684\u8BBF\u95EE\uFF0C\u90FD\u5FC5\u987B\u5148\u901A\u8FC7\u8FD9\u5C42\u62E6\u622A\uFF0C\u56E0\u6B64\u63D0\u4F9B\u4E86\u4E00\u79CD\u673A\u5236\uFF0C\u53EF\u4EE5\u5BF9\u5916\u754C\u7684\u8BBF\u95EE\u8FDB\u884C\u8FC7\u6EE4\u548C\u6539\u5199\u3002",paraId:0,tocIndex:0},{value:"ES6",paraId:1,tocIndex:0},{value:" \u539F\u751F\u63D0\u4F9B ",paraId:1,tocIndex:0},{value:"Proxy",paraId:1,tocIndex:0},{value:" \u6784\u9020\u51FD\u6570\uFF0C\u7528\u6765\u751F\u6210 ",paraId:1,tocIndex:0},{value:"Proxy",paraId:1,tocIndex:0},{value:" \u5B9E\u4F8B\u3002",paraId:1,tocIndex:0},{value:"new Proxy(target, handler)",paraId:2,tocIndex:0},{value:"target",paraId:3,tocIndex:0},{value:": \u8868\u793A\u6240\u8981\u62E6\u622A\u7684\u76EE\u6807\u5BF9\u8C61\u3002",paraId:3,tocIndex:0},{value:"handler",paraId:3,tocIndex:0},{value:": \u662F\u4E00\u4E2A\u5BF9\u8C61\uFF0C\u7528\u6765\u5B9A\u5236\u62E6\u622A\u884C\u4E3A\u3002\u540C\u4E00\u4E2A\u62E6\u622A\u5668\u51FD\u6570\uFF0C\u53EF\u4EE5\u8BBE\u7F6E\u62E6\u622A\u591A\u4E2A\u64CD\u4F5C\u3002",paraId:3,tocIndex:0},{value:`const handler = {
  get: function(target, name) {
    if (name === 'prototype') {
      return Object.prototype;
    }
    return 'Hello, ' + name;
  },

  apply: function(target, thisBinding, args) {
    return args[0];
  },

  construct: function(target, args) {
    return { value: args[1] };
  }
};

const proxyFn = new Proxy(function(x, y) {
  return x + y;
}, handler);

proxyFn(1, 2) // 1
new proxyFn(1, 2) // { value: 2 }
proxyFn.prototype === Object.prototype // true
proxyFn.Anima === "Hello, Anima" // true
`,paraId:4,tocIndex:0},{value:"Proxy",paraId:5,tocIndex:0},{value:" \u4E00\u5171\u652F\u6301 ",paraId:5,tocIndex:0},{value:"13",paraId:5,tocIndex:0},{value:" \u79CD\u62E6\u622A\u64CD\u4F5C\u3002",paraId:5,tocIndex:0},{value:"get(target, propKey, receiver)",paraId:6,tocIndex:0},{value:"\uFF1A\u62E6\u622A\u5BF9\u8C61\u5C5E\u6027\u7684\u8BFB\u53D6\u3002( ",paraId:6,tocIndex:0},{value:"proxy.foo",paraId:6,tocIndex:0},{value:" \u548C ",paraId:6,tocIndex:0},{value:"proxy['foo']",paraId:6,tocIndex:0},{value:")\u3002",paraId:6,tocIndex:0},{value:"set(target, propKey, value, receiver)",paraId:6,tocIndex:0},{value:"\uFF1A\u62E6\u622A\u5BF9\u8C61\u5C5E\u6027\u7684\u8BBE\u7F6E\uFF0C\u8FD4\u56DE\u4E00\u4E2A\u5E03\u5C14\u503C\u3002(",paraId:6,tocIndex:0},{value:"proxy.foo = v",paraId:6,tocIndex:0},{value:" \u6216 ",paraId:6,tocIndex:0},{value:"proxy['foo'] = v",paraId:6,tocIndex:0},{value:")\u3002",paraId:6,tocIndex:0},{value:"apply(target, object, args)",paraId:6,tocIndex:0},{value:"\uFF1A\u62E6\u622A ",paraId:6,tocIndex:0},{value:"Proxy ",paraId:6,tocIndex:0},{value:"\u5B9E\u4F8B\u4F5C\u4E3A\u51FD\u6570\u8C03\u7528\u7684\u64CD\u4F5C\u3002(",paraId:6,tocIndex:0},{value:"proxy(...args)",paraId:6,tocIndex:0},{value:"\u3001",paraId:6,tocIndex:0},{value:"proxy.call(object, ... args)",paraId:6,tocIndex:0},{value:"\u3001",paraId:6,tocIndex:0},{value:"proxy.apply(...)",paraId:6,tocIndex:0},{value:")\u3002",paraId:6,tocIndex:0},{value:"has(target, propKey)",paraId:6,tocIndex:0},{value:"\uFF1A\u62E6\u622A",paraId:6,tocIndex:0},{value:"propKey in proxy",paraId:6,tocIndex:0},{value:"\u7684\u64CD\u4F5C\uFF0C\u8FD4\u56DE\u4E00\u4E2A\u5E03\u5C14\u503C\u3002",paraId:6,tocIndex:0},{value:"construct(target, args)",paraId:6,tocIndex:0},{value:"\uFF1A\u62E6\u622A ",paraId:6,tocIndex:0},{value:"Proxy ",paraId:6,tocIndex:0},{value:"\u5B9E\u4F8B\u4F5C\u4E3A\u6784\u9020\u51FD\u6570\u8C03\u7528\u7684\u64CD\u4F5C\u3002(",paraId:6,tocIndex:0},{value:"new proxy(...args)",paraId:6,tocIndex:0},{value:")\u3002",paraId:6,tocIndex:0},{value:"deleteProperty(target, propKey)",paraId:6,tocIndex:0},{value:"\uFF1A\u62E6\u622A",paraId:6,tocIndex:0},{value:"delete proxy[propKey]",paraId:6,tocIndex:0},{value:"\u7684\u64CD\u4F5C\uFF0C\u8FD4\u56DE\u4E00\u4E2A\u5E03\u5C14\u503C\u3002",paraId:6,tocIndex:0},{value:"defineProperty(target, propKey, propDesc)",paraId:6,tocIndex:0},{value:"\uFF1A\u62E6\u622A",paraId:6,tocIndex:0},{value:"Object.defineProperty(proxy, propKey, propDesc\uFF09",paraId:6,tocIndex:0},{value:"\u3001 ",paraId:6,tocIndex:0},{value:"Object.defineProperties(proxy, propDescs)",paraId:6,tocIndex:0},{value:"\uFF0C\u8FD4\u56DE\u4E00\u4E2A\u5E03\u5C14\u503C\u3002",paraId:6,tocIndex:0},{value:"ownKeys(target)",paraId:6,tocIndex:0},{value:"\uFF1A\u62E6\u622A",paraId:6,tocIndex:0},{value:"Object.getOwnPropertyNames(proxy)",paraId:6,tocIndex:0},{value:"\u3001",paraId:6,tocIndex:0},{value:"Object.getOwnPropertySymbols(proxy)",paraId:6,tocIndex:0},{value:"\u3001",paraId:6,tocIndex:0},{value:"Object.keys(proxy)",paraId:6,tocIndex:0},{value:"\u3001",paraId:6,tocIndex:0},{value:"for...in",paraId:6,tocIndex:0},{value:"\u5FAA\u73AF\uFF0C\u8FD4\u56DE\u4E00\u4E2A\u6570\u7EC4\u3002\u8BE5\u65B9\u6CD5\u8FD4\u56DE\u76EE\u6807\u5BF9\u8C61\u6240\u6709\u81EA\u8EAB\u7684\u5C5E\u6027\u7684\u5C5E\u6027\u540D\uFF0C\u800C",paraId:6,tocIndex:0},{value:"Object.keys()",paraId:6,tocIndex:0},{value:"\u7684\u8FD4\u56DE\u7ED3\u679C\u4EC5\u5305\u62EC\u76EE\u6807\u5BF9\u8C61\u81EA\u8EAB\u7684\u53EF\u904D\u5386\u5C5E\u6027\u3002",paraId:6,tocIndex:0},{value:"getOwnPropertyDescriptor(target, propKey)",paraId:6,tocIndex:0},{value:"\uFF1A\u62E6\u622A",paraId:6,tocIndex:0},{value:"Object.getOwnPropertyDescriptor(proxy, propKey)",paraId:6,tocIndex:0},{value:"\uFF0C\u8FD4\u56DE\u5C5E\u6027\u7684\u63CF\u8FF0\u5BF9\u8C61\u3002",paraId:6,tocIndex:0},{value:"preventExtensions(target)",paraId:6,tocIndex:0},{value:"\uFF1A\u62E6\u622A",paraId:6,tocIndex:0},{value:"Object.preventExtensions(proxy)",paraId:6,tocIndex:0},{value:"\uFF0C\u8FD4\u56DE\u4E00\u4E2A\u5E03\u5C14\u503C\u3002",paraId:6,tocIndex:0},{value:"isExtensible(target)",paraId:6,tocIndex:0},{value:"\uFF1A\u62E6\u622A",paraId:6,tocIndex:0},{value:"Object.isExtensible(proxy)",paraId:6,tocIndex:0},{value:"\uFF0C\u8FD4\u56DE\u4E00\u4E2A\u5E03\u5C14\u503C\u3002",paraId:6,tocIndex:0},{value:"getPrototypeOf(target)",paraId:6,tocIndex:0},{value:"\uFF1A\u62E6\u622A",paraId:6,tocIndex:0},{value:"Object.getPrototypeOf(proxy)",paraId:6,tocIndex:0},{value:"\uFF0C\u8FD4\u56DE\u4E00\u4E2A\u5BF9\u8C61\u3002",paraId:6,tocIndex:0},{value:"setPrototypeOf(target, proto)",paraId:6,tocIndex:0},{value:"\uFF1A\u62E6\u622A",paraId:6,tocIndex:0},{value:"Object.setPrototypeOf(proxy, proto)",paraId:6,tocIndex:0},{value:"\uFF0C\u8FD4\u56DE\u4E00\u4E2A\u5E03\u5C14\u503C\u3002\u5982\u679C\u76EE\u6807\u5BF9\u8C61\u662F\u51FD\u6570\uFF0C\u90A3\u4E48\u8FD8\u6709\u4E24\u79CD\u989D\u5916\u64CD\u4F5C\u53EF\u4EE5\u62E6\u622A\u3002",paraId:6,tocIndex:0},{value:"\u4E0B\u9762\u6211\u4EEC\u6765\u770B\u770B",paraId:7,tocIndex:0},{value:"Proxy",paraId:7,tocIndex:0},{value:"\u5B9E\u4F8B\u7684\u65B9\u6CD5\u3002",paraId:7,tocIndex:0},{value:"get(target, propKey, receiver)",paraId:8,tocIndex:1},{value:"target",paraId:9,tocIndex:1},{value:": \u5FC5\u9009\uFF0C\u76EE\u6807\u5BF9\u8C61\u3002",paraId:9,tocIndex:1},{value:"propKey",paraId:9,tocIndex:1},{value:": \u5FC5\u9009\uFF0C\u5C5E\u6027\u540D\u3002",paraId:9,tocIndex:1},{value:"receiver",paraId:9,tocIndex:1},{value:": \u53EF\u9009\uFF0C",paraId:9,tocIndex:1},{value:"Proxy",paraId:9,tocIndex:1},{value:"\u5B9E\u4F8B\u672C\u8EAB(\u64CD\u4F5C\u884C\u4E3A\u6240\u9488\u5BF9\u7684\u5BF9\u8C61)\u3002",paraId:9,tocIndex:1},{value:"get",paraId:10,tocIndex:1},{value:"\u65B9\u6CD5\u7528\u4E8E\u62E6\u622A\u67D0\u4E2A\u5C5E\u6027\u7684\u8BFB\u53D6\u64CD\u4F5C\u3002",paraId:10,tocIndex:1},{value:"\u4F7F\u7528",paraId:11,tocIndex:1},{value:"get",paraId:11,tocIndex:1},{value:"\u62E6\u622A\uFF0C\u5B9E\u73B0\u6570\u7EC4\u8BFB\u53D6\u8D1F\u6570\u7684\u7D22\u5F15\u3002",paraId:11,tocIndex:1},{value:`function createArray(...elements) {
  const handler = {
    get(target, propKey, receiver) {
      const index = Number(propKey);
      if (index < 0) {
        propKey = String(target.length + index);
      }
      return Reflect.get(target, propKey, receiver);
    }
  };

  const target = [];
  target.push(...elements);
  return new Proxy(target, handler);
}

const arr = createArray('a', 'b', 'c');
arr[-1] // c
`,paraId:12,tocIndex:1},{value:"set(target, propKey, value, receiver)",paraId:13,tocIndex:2},{value:"target",paraId:14,tocIndex:2},{value:": \u5FC5\u9009\uFF0C\u76EE\u6807\u5BF9\u8C61\u3002",paraId:14,tocIndex:2},{value:"propKey",paraId:14,tocIndex:2},{value:": \u5FC5\u9009\uFF0C\u5C5E\u6027\u540D\u3002",paraId:14,tocIndex:2},{value:"value",paraId:14,tocIndex:2},{value:": \u5FC5\u9009\uFF0C\u5C5E\u6027\u503C\u3002",paraId:14,tocIndex:2},{value:"receiver",paraId:14,tocIndex:2},{value:": \u53EF\u9009\uFF0C",paraId:14,tocIndex:2},{value:"Proxy",paraId:14,tocIndex:2},{value:"\u5B9E\u4F8B\u672C\u8EAB(\u64CD\u4F5C\u884C\u4E3A\u6240\u9488\u5BF9\u7684\u5BF9\u8C61)\u3002",paraId:14,tocIndex:2},{value:"set",paraId:15,tocIndex:2},{value:"\u65B9\u6CD5\u7528\u6765\u62E6\u622A\u67D0\u4E2A\u5C5E\u6027\u7684\u8D4B\u503C\u64CD\u4F5C\u3002",paraId:15,tocIndex:2},{value:"\u5047\u5B9A",paraId:16,tocIndex:2},{value:"Person",paraId:16,tocIndex:2},{value:"\u5BF9\u8C61\u6709\u4E00\u4E2A ",paraId:16,tocIndex:2},{value:"age",paraId:16,tocIndex:2},{value:" \u5C5E\u6027\uFF0C\u8BE5\u5C5E\u6027\u5E94\u8BE5\u662F\u4E00\u4E2A\u4E0D\u5927\u4E8E ",paraId:16,tocIndex:2},{value:"200",paraId:16,tocIndex:2},{value:" \u7684\u6574\u6570\uFF0C\u90A3\u4E48\u53EF\u4EE5\u4F7F\u7528",paraId:16,tocIndex:2},{value:"Proxy",paraId:16,tocIndex:2},{value:"\u4FDD\u8BC1 ",paraId:16,tocIndex:2},{value:"age",paraId:16,tocIndex:2},{value:" \u7684\u5C5E\u6027\u503C\u7B26\u5408\u8981\u6C42\u3002",paraId:16,tocIndex:2},{value:`const validator = {
  set: function(obj, prop, value) {
    if (prop === 'age') {
      if (!Number.isInteger(value)) {
        throw new TypeError('The age is not an integer');
      }
      if (value > 200) {
        throw new RangeError('The age seems invalid');
      }
    }
    // \u5BF9\u4E8E\u6EE1\u8DB3\u6761\u4EF6\u7684 age \u5C5E\u6027\u4EE5\u53CA\u5176\u4ED6\u5C5E\u6027\uFF0C\u76F4\u63A5\u4FDD\u5B58
    obj[prop] = value;
  }
};
const person = new Proxy({}, validator);
person.age = 100;

person.age // 100
person.age = 'young' // \u62A5\u9519
person.age = 300 // \u62A5\u9519
`,paraId:17,tocIndex:2},{value:"apply(target, object, args)",paraId:18,tocIndex:3},{value:"target",paraId:19,tocIndex:3},{value:": \u5FC5\u9009\uFF0C\u76EE\u6807\u5BF9\u8C61\u3002",paraId:19,tocIndex:3},{value:"object",paraId:19,tocIndex:3},{value:": \u5FC5\u9009\uFF0C\u76EE\u6807\u5BF9\u8C61\u7684\u4E0A\u4E0B\u6587\u5BF9\u8C61(",paraId:19,tocIndex:3},{value:"this",paraId:19,tocIndex:3},{value:")\u3002",paraId:19,tocIndex:3},{value:"args",paraId:19,tocIndex:3},{value:": \u5FC5\u9009\uFF0C\u76EE\u6807\u5BF9\u8C61\u7684\u53C2\u6570\u6570\u7EC4\u3002",paraId:19,tocIndex:3},{value:"apply",paraId:20,tocIndex:3},{value:"\u65B9\u6CD5\u62E6\u622A\u51FD\u6570\u7684\u8C03\u7528\u3001",paraId:20,tocIndex:3},{value:"call",paraId:20,tocIndex:3},{value:"\u548C",paraId:20,tocIndex:3},{value:"apply",paraId:20,tocIndex:3},{value:"\u64CD\u4F5C\u3002",paraId:20,tocIndex:3},{value:`const twice = {
  apply (target, ctx, args) {
    return Reflect.apply(...arguments) * 2;
  }
};
function sum (left, right) {
  return left + right;
};
const proxy = new Proxy(sum, twice);
proxy(1, 2) // 6
proxy.call(null, 5, 6) // 22
proxy.apply(null, [7, 8]) // 30
`,paraId:21,tocIndex:3},{value:"\u53E6\u5916\uFF0C\u76F4\u63A5\u8C03\u7528",paraId:22,tocIndex:3},{value:"Reflect.apply",paraId:22,tocIndex:3},{value:"\u65B9\u6CD5\uFF0C\u4E5F\u4F1A\u88AB\u62E6\u622A\u3002",paraId:22,tocIndex:3},{value:`Reflect.apply(proxy, null, [9, 10]) // 38
`,paraId:23,tocIndex:3},{value:"has(target, propKey)",paraId:24,tocIndex:4},{value:"target",paraId:25,tocIndex:4},{value:": \u5FC5\u9009\uFF0C\u76EE\u6807\u5BF9\u8C61\u3002",paraId:25,tocIndex:4},{value:"propKey",paraId:25,tocIndex:4},{value:": \u5FC5\u9009\uFF0C\u5C5E\u6027\u540D\u3002",paraId:25,tocIndex:4},{value:"has",paraId:26,tocIndex:4},{value:"\u65B9\u6CD5\u7528\u6765\u62E6\u622A",paraId:26,tocIndex:4},{value:"HasProperty",paraId:26,tocIndex:4},{value:"\u64CD\u4F5C\uFF0C\u5373\u5224\u65AD\u5BF9\u8C61\u662F\u5426\u5177\u6709\u67D0\u4E2A\u5C5E\u6027\u3002",paraId:26,tocIndex:4},{value:"\u5178\u578B\u7684\u64CD\u4F5C\u5C31\u662F",paraId:27,tocIndex:4},{value:"in",paraId:27,tocIndex:4},{value:"\u8FD0\u7B97\u7B26\u3002",paraId:27,tocIndex:4},{value:"\u867D\u7136",paraId:27,tocIndex:4},{value:"for...in",paraId:27,tocIndex:4},{value:"\u5FAA\u73AF\u4E5F\u7528\u5230\u4E86",paraId:27,tocIndex:4},{value:"in",paraId:27,tocIndex:4},{value:"\u8FD0\u7B97\u7B26\uFF0C\u4F46\u662F",paraId:27,tocIndex:4},{value:"has",paraId:27,tocIndex:4},{value:"\u62E6\u622A\u5BF9",paraId:27,tocIndex:4},{value:"for...in",paraId:27,tocIndex:4},{value:"\u5FAA\u73AF\u4E0D\u751F\u6548\u3002",paraId:27,tocIndex:4},{value:"\u62E6\u622A\u7684\u662F",paraId:27,tocIndex:4},{value:"HasProperty",paraId:27,tocIndex:4},{value:"\u64CD\u4F5C\uFF0C\u800C\u4E0D\u662F",paraId:27,tocIndex:4},{value:"HasOwnProperty",paraId:27,tocIndex:4},{value:"\u64CD\u4F5C\uFF0C\u5373",paraId:27,tocIndex:4},{value:"has",paraId:27,tocIndex:4},{value:"\u65B9\u6CD5\u4E0D\u4F1A\u5224\u65AD\u4E00\u4E2A\u5C5E\u6027\u662F\u5BF9\u8C61\u81EA\u8EAB\u7684\u5C5E\u6027\uFF0C\u8FD8\u662F\u7EE7\u627F\u7684\u5C5E\u6027\u3002",paraId:27,tocIndex:4},{value:`const handler = {
  has (target, key) {
    if (key[0] === '_') {
      return false;
    }
    return key in target;
  }
};
const target = { _prop: 'foo', prop: 'foo' };
const proxy = new Proxy(target, handler);
'_prop' in proxy // false
'prop' in proxy // true
`,paraId:28,tocIndex:4},{value:"construct(target, args)",paraId:29,tocIndex:5},{value:"target",paraId:30,tocIndex:5},{value:": \u5FC5\u9009\uFF0C\u76EE\u6807\u5BF9\u8C61\u3002",paraId:30,tocIndex:5},{value:"args",paraId:30,tocIndex:5},{value:": \u5FC5\u9009\uFF0C\u6784\u9020\u51FD\u6570\u7684\u53C2\u6570\u5BF9\u8C61\u3002",paraId:30,tocIndex:5},{value:"construct",paraId:31,tocIndex:5},{value:"\u65B9\u6CD5\u7528\u4E8E\u62E6\u622A",paraId:31,tocIndex:5},{value:"new",paraId:31,tocIndex:5},{value:"\u547D\u4EE4\uFF0C\u8FD4\u56DE\u7684\u5FC5\u987B\u662F\u4E00\u4E2A\u5BF9\u8C61\uFF0C\u5426\u5219\u4F1A\u62A5\u9519\u3002",paraId:31,tocIndex:5},{value:`const handler = {
  construct: function(target, args) {
    console.log('called: ' + args.join(', '));
    return { value: args[0] * 10 };
  }
};
const p = new Proxy(function () {}, handler);

(new p(2, 3)).value
// "called: 2,3"
// 20
`,paraId:32,tocIndex:5},{value:"deleteProperty(target, propKey)",paraId:33,tocIndex:6},{value:"target",paraId:34,tocIndex:6},{value:": \u5FC5\u9009\uFF0C\u76EE\u6807\u5BF9\u8C61\u3002",paraId:34,tocIndex:6},{value:"propKey",paraId:34,tocIndex:6},{value:": \u5FC5\u9009\uFF0C\u8981\u5220\u9664\u7684\u5C5E\u6027\u7684",paraId:34,tocIndex:6},{value:"key",paraId:34,tocIndex:6},{value:"\u3002",paraId:34,tocIndex:6},{value:"deleteProperty",paraId:35,tocIndex:6},{value:"\u65B9\u6CD5\u7528\u4E8E\u62E6\u622A",paraId:35,tocIndex:6},{value:"delete",paraId:35,tocIndex:6},{value:"\u64CD\u4F5C\uFF0C\u8FD4\u56DE\u5E03\u5C14\u503C\u3002",paraId:35,tocIndex:6},{value:"\u5982\u679C\u8FD9\u4E2A\u65B9\u6CD5\u629B\u51FA\u9519\u8BEF\u6216\u8005\u8FD4\u56DE ",paraId:36,tocIndex:6},{value:"false",paraId:36,tocIndex:6},{value:"\uFF0C\u5219\u8BF4\u660E\u5F53\u524D\u5C5E\u6027",paraId:36,tocIndex:6},{value:"delete",paraId:36,tocIndex:6},{value:"\u5931\u8D25\u3002",paraId:36,tocIndex:6},{value:"\u76EE\u6807\u5BF9\u8C61\u81EA\u8EAB\u7684\u4E0D\u53EF\u914D\u7F6E\uFF08",paraId:37,tocIndex:6},{value:"configurable",paraId:37,tocIndex:6},{value:"\uFF09\u7684\u5C5E\u6027\uFF0C\u4E0D\u80FD\u88AB",paraId:37,tocIndex:6},{value:"deleteProperty",paraId:37,tocIndex:6},{value:"\u65B9\u6CD5\u5220\u9664\uFF0C\u5426\u5219\u62A5\u9519\u3002",paraId:37,tocIndex:6},{value:`const handler = {
  deleteProperty (target, key) {
    invariant(key, 'delete');
    delete target[key];
    return true;
  }
};
function invariant (key, action) {
  if (key[0] === '_') {
    throw new Error(\`Invalid attempt to \${action} private "\${key}" property\`);
  }
}

const target = { _prop: 'aa', prop: 'bb' };
const proxy = new Proxy(target, handler);
delete proxy._prop
// Error: Invalid attempt to delete private "_prop" property
delete proxy.prop
// true
`,paraId:38,tocIndex:6},{value:"defineProperty(target, propKey, propDesc)",paraId:39,tocIndex:7},{value:"target",paraId:40,tocIndex:7},{value:": \u5FC5\u9009\uFF0C\u76EE\u6807\u5BF9\u8C61\u3002",paraId:40,tocIndex:7},{value:"propKey",paraId:40,tocIndex:7},{value:": \u5FC5\u9009\uFF0C\u5B9A\u4E49\u7684\u5C5E\u6027\u540D\u3002",paraId:40,tocIndex:7},{value:"propDesc",paraId:40,tocIndex:7},{value:": \u5FC5\u9009\uFF0C\u5C5E\u6027\u7684\u4FE1\u606F(",paraId:40,tocIndex:7},{value:"enumerable",paraId:40,tocIndex:7},{value:"(\u53EF\u904D\u5386)\uFF0C",paraId:40,tocIndex:7},{value:"configurable",paraId:40,tocIndex:7},{value:"(\u53EF\u914D\u7F6E)\uFF0C",paraId:40,tocIndex:7},{value:"writable",paraId:40,tocIndex:7},{value:"(\u53EF\u91CD\u5199)\uFF0C",paraId:40,tocIndex:7},{value:"value",paraId:40,tocIndex:7},{value:"(\u503C))\u3002",paraId:40,tocIndex:7},{value:"defineProperty",paraId:41,tocIndex:7},{value:"\u65B9\u6CD5\u62E6\u622A\u4E86",paraId:41,tocIndex:7},{value:"Object.defineProperty",paraId:41,tocIndex:7},{value:"\u64CD\u4F5C\u3002",paraId:41,tocIndex:7},{value:`const handler = {
  defineProperty (target, key, descriptor) {
    return false;
  }
};
const target = {};
const proxy = new Proxy(target, handler);
proxy.aa = 'bb' // \u4E0D\u4F1A\u751F\u6548
`,paraId:42,tocIndex:7},{value:"\u5982\u679C\u76EE\u6807\u5BF9\u8C61\u4E0D\u53EF\u6269\u5C55\uFF08",paraId:43,tocIndex:7},{value:"non-extensible",paraId:43,tocIndex:7},{value:"\uFF09\uFF0C\u5219",paraId:43,tocIndex:7},{value:"defineProperty",paraId:43,tocIndex:7},{value:"\u4E0D\u80FD\u589E\u52A0\u76EE\u6807\u5BF9\u8C61\u4E0A\u4E0D\u5B58\u5728\u7684\u5C5E\u6027\uFF0C\u5426\u5219\u4F1A\u62A5\u9519\u3002",paraId:43,tocIndex:7},{value:"\u5982\u679C\u76EE\u6807\u5BF9\u8C61\u7684\u67D0\u4E2A\u5C5E\u6027\u4E0D\u53EF\u5199\uFF08",paraId:43,tocIndex:7},{value:"writable",paraId:43,tocIndex:7},{value:"\uFF09\u6216\u4E0D\u53EF\u914D\u7F6E\uFF08",paraId:43,tocIndex:7},{value:"configurable",paraId:43,tocIndex:7},{value:"\uFF09\uFF0C\u5219",paraId:43,tocIndex:7},{value:"defineProperty",paraId:43,tocIndex:7},{value:"\u65B9\u6CD5\u4E0D\u5F97\u6539\u53D8\u8FD9\u4E24\u4E2A\u8BBE\u7F6E\u3002",paraId:43,tocIndex:7},{value:"ownKeys(target)",paraId:44,tocIndex:8},{value:"target",paraId:45,tocIndex:8},{value:": \u5FC5\u9009\uFF0C\u76EE\u6807\u5BF9\u8C61\u3002",paraId:45,tocIndex:8},{value:"ownKeys",paraId:46,tocIndex:8},{value:"\u65B9\u6CD5\u7528\u6765\u62E6\u622A\u5BF9\u8C61 ",paraId:46,tocIndex:8},{value:"\u81EA\u8EAB\u5C5E\u6027",paraId:46,tocIndex:8},{value:" \u7684\u8BFB\u53D6\u64CD\u4F5C\u3002\u5305\u62EC\u53EF\u4EE5\u901A\u8FC7\u4EE5\u4E0B\u65B9\u6CD5\u83B7\u5F97\u7684\u5C5E\u6027\u3002",paraId:46,tocIndex:8},{value:"Object.getOwnPropertyNames()",paraId:47,tocIndex:8},{value:"Object.getOwnPropertySymbols()",paraId:47,tocIndex:8},{value:"Object.keys()",paraId:47,tocIndex:8},{value:"for...in",paraId:47,tocIndex:8},{value:"\u5FAA\u73AF",paraId:47,tocIndex:8},{value:"\u4F7F\u7528",paraId:48,tocIndex:8},{value:"Object.keys",paraId:48,tocIndex:8},{value:"\u65B9\u6CD5\u65F6\uFF0C\u6709\u4E09\u7C7B\u5C5E\u6027\u4F1A\u88AB",paraId:48,tocIndex:8},{value:"ownKeys",paraId:48,tocIndex:8},{value:"\u65B9\u6CD5\u81EA\u52A8\u8FC7\u6EE4\uFF0C\u4E0D\u4F1A\u8FD4\u56DE\uFF1A",paraId:48,tocIndex:8},{value:"\u76EE\u6807\u5BF9\u8C61\u4E0A\u4E0D\u5B58\u5728\u7684\u5C5E\u6027",paraId:49,tocIndex:8},{value:"\u5C5E\u6027\u540D\u4E3A ",paraId:49,tocIndex:8},{value:"Symbol",paraId:49,tocIndex:8},{value:" \u503C",paraId:49,tocIndex:8},{value:"\u4E0D\u53EF\u904D\u5386\uFF08",paraId:49,tocIndex:8},{value:"enumerable",paraId:49,tocIndex:8},{value:"\uFF09\u7684\u5C5E\u6027",paraId:49,tocIndex:8},{value:`const target = {
  a: 1,
  b: 2,
  c: 3,
  [Symbol.for('secret')]: '4',
};
Object.defineProperty(target, 'key', {
  enumerable: false,
  configurable: true,
  writable: true,
  value: 'static'
});
const handler = {
  ownKeys(target) {
    return ['a', 'd', Symbol.for('secret'), 'key'];
  }
};
const proxy = new Proxy(target, handler);
Object.keys(proxy) // ['a']
`,paraId:50,tocIndex:8},{value:"for...in",paraId:51,tocIndex:8},{value:"\u5FAA\u73AF\u4E5F\u53D7\u5230",paraId:51,tocIndex:8},{value:"ownKeys",paraId:51,tocIndex:8},{value:"\u65B9\u6CD5\u7684\u62E6\u622A\u3002",paraId:51,tocIndex:8},{value:`const obj = { hello: 'world' };
const proxy = new Proxy(obj, {
  ownKeys: function () {
    return ['a', 'b'];
  }
});

for (const key in proxy) {
  console.log(key); // \u6CA1\u6709\u4EFB\u4F55\u8F93\u51FA
}
`,paraId:52,tocIndex:8},{value:"ownKeys",paraId:53,tocIndex:8},{value:"\u65B9\u6CD5\u8FD4\u56DE\u7684\u6570\u7EC4\u6210\u5458\uFF0C\u53EA\u80FD\u662F\u5B57\u7B26\u4E32\u6216",paraId:53,tocIndex:8},{value:"Symbol",paraId:53,tocIndex:8},{value:"\u503C\u3002\u5982\u679C\u6709\u5176\u4ED6\u7C7B\u578B\u7684\u503C\uFF0C\u6216\u8005\u8FD4\u56DE\u7684\u6839\u672C\u4E0D\u662F\u6570\u7EC4\uFF0C\u5C31\u4F1A\u62A5\u9519\u3002",paraId:53,tocIndex:8},{value:"\u5982\u679C\u76EE\u6807\u5BF9\u8C61\u81EA\u8EAB\u5305\u542B\u4E0D\u53EF\u914D\u7F6E\u7684\u5C5E\u6027\uFF0C\u5219\u8BE5\u5C5E\u6027\u5FC5\u987B\u88AB",paraId:53,tocIndex:8},{value:"ownKeys",paraId:53,tocIndex:8},{value:"\u65B9\u6CD5\u8FD4\u56DE\uFF0C\u5426\u5219\u62A5\u9519\u3002",paraId:53,tocIndex:8},{value:"\u5982\u679C\u76EE\u6807\u5BF9\u8C61\u662F\u4E0D\u53EF\u6269\u5C55\u7684\uFF08",paraId:53,tocIndex:8},{value:"non-extensible",paraId:53,tocIndex:8},{value:"\uFF09\uFF0C\u8FD9\u65F6",paraId:53,tocIndex:8},{value:"ownKeys",paraId:53,tocIndex:8},{value:"\u65B9\u6CD5\u8FD4\u56DE\u7684\u6570\u7EC4\u4E4B\u4E2D\uFF0C\u5FC5\u987B\u5305\u542B\u539F\u5BF9\u8C61\u7684\u6240\u6709\u5C5E\u6027\uFF0C\u4E14\u4E0D\u80FD\u5305\u542B\u591A\u4F59\u7684\u5C5E\u6027\uFF0C\u5426\u5219\u62A5\u9519\u3002",paraId:53,tocIndex:8},{value:"getOwnPropertyDescriptor(target, propKey)",paraId:54,tocIndex:9},{value:"target",paraId:55,tocIndex:9},{value:": \u5FC5\u9009\uFF0C\u76EE\u6807\u5BF9\u8C61\u3002",paraId:55,tocIndex:9},{value:"propKey",paraId:55,tocIndex:9},{value:": \u5FC5\u9009\uFF0C\u5C5E\u6027\u540D\u3002",paraId:55,tocIndex:9},{value:"getOwnPropertyDescriptor",paraId:56,tocIndex:9},{value:"\u65B9\u6CD5\u62E6\u622A",paraId:56,tocIndex:9},{value:"Object.getOwnPropertyDescriptor()",paraId:56,tocIndex:9},{value:"\uFF0C\u8FD4\u56DE\u4E00\u4E2A\u5C5E\u6027\u63CF\u8FF0\u5BF9\u8C61\u6216\u8005",paraId:56,tocIndex:9},{value:"undefined",paraId:56,tocIndex:9},{value:"\u3002",paraId:56,tocIndex:9},{value:`const handler = {
  getOwnPropertyDescriptor (target, key) {
    if (key[0] === '_') {
      return;
    }
    return Object.getOwnPropertyDescriptor(target, key);
  }
};
const target = { _prop: 'aa', prop: 'bb' };
const proxy = new Proxy(target, handler);
Object.getOwnPropertyDescriptor(proxy, 'prop2') // undefined
Object.getOwnPropertyDescriptor(proxy, '_prop') // undefined
Object.getOwnPropertyDescriptor(proxy, 'prop')
// { value: 'bb', writable: true, enumerable: true, configurable: true } 
`,paraId:57,tocIndex:9},{value:"preventExtensions(target)",paraId:58,tocIndex:10},{value:"target",paraId:59,tocIndex:10},{value:": \u5FC5\u9009\uFF0C\u76EE\u6807\u5BF9\u8C61\u3002",paraId:59,tocIndex:10},{value:"preventExtensions",paraId:60,tocIndex:10},{value:"\u65B9\u6CD5\u62E6\u622A",paraId:60,tocIndex:10},{value:"Object.preventExtensions()",paraId:60,tocIndex:10},{value:"\uFF0C\u8BE5\u65B9\u6CD5\u5FC5\u987B\u8FD4\u56DE\u4E00\u4E2A\u5E03\u5C14\u503C\uFF0C\u5426\u5219\u4F1A\u88AB\u81EA\u52A8\u8F6C\u4E3A\u5E03\u5C14\u503C\u3002",paraId:60,tocIndex:10},{value:"\u8FD9\u4E2A\u65B9\u6CD5\u6709\u4E00\u4E2A\u9650\u5236\uFF0C\u53EA\u6709\u76EE\u6807\u5BF9\u8C61\u4E0D\u53EF\u6269\u5C55\u65F6(\u5373",paraId:61,tocIndex:10},{value:"Object.isExtensible(proxy)",paraId:61,tocIndex:10},{value:"\u4E3A ",paraId:61,tocIndex:10},{value:"false",paraId:61,tocIndex:10},{value:")\uFF0C",paraId:61,tocIndex:10},{value:"proxy.preventExtensions",paraId:61,tocIndex:10},{value:"\u624D\u80FD\u8FD4\u56DE ",paraId:61,tocIndex:10},{value:"true",paraId:61,tocIndex:10},{value:"\uFF0C\u5426\u5219\u4F1A\u62A5\u9519\u3002",paraId:61,tocIndex:10},{value:`const proxy = new Proxy({}, {
  preventExtensions: function(target) {
    console.log('called');
    Object.preventExtensions(target);
    return true;
  }
});
Object.preventExtensions(proxy)
// "called"
// Proxy {}
`,paraId:62,tocIndex:10},{value:"isExtensible(target)",paraId:63,tocIndex:11},{value:"target",paraId:64,tocIndex:11},{value:": \u5FC5\u9009\uFF0C\u76EE\u6807\u5BF9\u8C61\u3002",paraId:64,tocIndex:11},{value:"isExtensible",paraId:65,tocIndex:11},{value:"\u65B9\u6CD5\u62E6\u622A",paraId:65,tocIndex:11},{value:"Object.isExtensible",paraId:65,tocIndex:11},{value:"\uFF0C\u8BE5\u65B9\u6CD5\u53EA\u80FD\u8FD4\u56DE\u5E03\u5C14\u503C\uFF0C\u5426\u5219\u8FD4\u56DE\u503C\u4F1A\u88AB\u81EA\u52A8\u8F6C\u4E3A\u5E03\u5C14\u503C\u3002",paraId:65,tocIndex:11},{value:`const proxy = new Proxy({}, {
  isExtensible: function(target) {
    console.log("called");
    return true;
  }
});

Object.isExtensible(proxy)
// "called"
// true
`,paraId:66,tocIndex:11},{value:"getPrototypeOf(target)",paraId:67,tocIndex:12},{value:"target",paraId:68,tocIndex:12},{value:": \u5FC5\u9009\uFF0C\u76EE\u6807\u5BF9\u8C61\u3002",paraId:68,tocIndex:12},{value:"getPrototypeOf",paraId:69,tocIndex:12},{value:"\u65B9\u6CD5\u4E3B\u8981\u7528\u6765\u62E6\u622A\u83B7\u53D6\u5BF9\u8C61\u539F\u578B\uFF0C\u8FD4\u56DE\u4E00\u4E2A\u5BF9\u8C61\u6216\u8005",paraId:69,tocIndex:12},{value:"null",paraId:69,tocIndex:12},{value:"\uFF0C\u5426\u5219\u62A5\u9519\u3002\u4E3B\u8981\u53EF\u4EE5\u62E6\u622A\u4EE5\u4E0B\u64CD\u4F5C\uFF1A",paraId:69,tocIndex:12},{value:"Object.prototype.proto",paraId:70,tocIndex:12},{value:"Object.prototype.isPrototypeOf()",paraId:70,tocIndex:12},{value:"Object.getPrototypeOf()",paraId:70,tocIndex:12},{value:"Reflect.getPrototypeOf()",paraId:70,tocIndex:12},{value:"instanceof",paraId:70,tocIndex:12},{value:"\u5982\u679C\u76EE\u6807\u5BF9\u8C61\u4E0D\u53EF\u6269\u5C55\uFF08",paraId:71,tocIndex:12},{value:"non-extensible",paraId:71,tocIndex:12},{value:"\uFF09\uFF0C ",paraId:71,tocIndex:12},{value:"getPrototypeOf",paraId:71,tocIndex:12},{value:"\u65B9\u6CD5\u5FC5\u987B\u8FD4\u56DE\u76EE\u6807\u5BF9\u8C61\u7684\u539F\u578B\u5BF9\u8C61\u3002",paraId:71,tocIndex:12},{value:`const proto = {};
const p = new Proxy({}, {
  getPrototypeOf(target) {
    return proto;
  }
});
Object.getPrototypeOf(p) === proto // true
`,paraId:72,tocIndex:12},{value:"setPrototypeOf(target, proto)",paraId:73,tocIndex:13},{value:"target",paraId:74,tocIndex:13},{value:": \u5FC5\u9009\uFF0C\u76EE\u6807\u5BF9\u8C61\u3002",paraId:74,tocIndex:13},{value:"proto",paraId:74,tocIndex:13},{value:": \u5FC5\u9009\uFF0C\u5BF9\u8C61\u7684\u539F\u578B\u3002",paraId:74,tocIndex:13},{value:"setPrototypeOf",paraId:75,tocIndex:13},{value:"\u65B9\u6CD5\u4E3B\u8981\u7528\u6765\u62E6\u622A",paraId:75,tocIndex:13},{value:"Object.setPrototypeOf",paraId:75,tocIndex:13},{value:"\u65B9\u6CD5\uFF0C\u8FD4\u56DE\u4E00\u4E2A\u5E03\u5C14\u503C\u3002",paraId:75,tocIndex:13},{value:`const handler = {
  setPrototypeOf (target, proto) {
    throw new Error('Changing the prototype is forbidden');
  }
};
const proto = {};
const target = function () {};
const proxy = new Proxy(target, handler);
Object.setPrototypeOf(proxy, proto);
// Error: Changing the prototype is forbidden
`,paraId:76,tocIndex:13},{value:"\u5C06",paraId:77,tocIndex:14},{value:"Object",paraId:77,tocIndex:14},{value:"\u5BF9\u8C61\u7684\u4E00\u4E9B\u660E\u663E\u5C5E\u4E8E\u8BED\u8A00\u5185\u90E8\u7684\u65B9\u6CD5(\u6BD4\u5982",paraId:77,tocIndex:14},{value:"Object.defineProperty",paraId:77,tocIndex:14},{value:")\uFF0C\u653E\u5230",paraId:77,tocIndex:14},{value:"Reflect",paraId:77,tocIndex:14},{value:"\u5BF9\u8C61\u4E0A\u3002",paraId:77,tocIndex:14},{value:"\u4FEE\u6539\u67D0\u4E9B",paraId:77,tocIndex:14},{value:"Object",paraId:77,tocIndex:14},{value:"\u65B9\u6CD5\u7684\u8FD4\u56DE\u7ED3\u679C\uFF0C\u8BA9\u5176\u53D8\u5F97\u66F4\u5408\u7406\u3002",paraId:77,tocIndex:14},{value:"\u8BA9",paraId:77,tocIndex:14},{value:"Object",paraId:77,tocIndex:14},{value:"\u64CD\u4F5C\u90FD\u53D8\u6210\u51FD\u6570\u884C\u4E3A\u3002",paraId:77,tocIndex:14},{value:"Reflect",paraId:77,tocIndex:14},{value:"\u5BF9\u8C61\u7684\u65B9\u6CD5\u4E0E",paraId:77,tocIndex:14},{value:"Proxy",paraId:77,tocIndex:14},{value:"\u5BF9\u8C61\u7684\u65B9\u6CD5\u4E00\u4E00\u5BF9\u5E94\uFF0C\u53EA\u8981\u662F",paraId:77,tocIndex:14},{value:"Proxy",paraId:77,tocIndex:14},{value:"\u5BF9\u8C61\u7684\u65B9\u6CD5\uFF0C\u5C31\u80FD\u5728",paraId:77,tocIndex:14},{value:"Reflect",paraId:77,tocIndex:14},{value:"\u5BF9\u8C61\u4E0A\u627E\u5230\u5BF9\u5E94\u7684\u65B9\u6CD5\u3002\u8FD9\u5C31\u8BA9",paraId:77,tocIndex:14},{value:"Proxy",paraId:77,tocIndex:14},{value:"\u5BF9\u8C61\u53EF\u4EE5\u65B9\u4FBF\u5730\u8C03\u7528\u5BF9\u5E94\u7684",paraId:77,tocIndex:14},{value:"Reflect",paraId:77,tocIndex:14},{value:`\u65B9\u6CD5\uFF0C\u5B8C\u6210\u9ED8\u8BA4\u884C\u4E3A\uFF0C\u4F5C\u4E3A\u4FEE\u6539\u884C\u4E3A\u7684\u57FA\u7840\u3002
`,paraId:77,tocIndex:14},{value:"Reflect",paraId:77,tocIndex:14},{value:"\u5BF9\u8C61\u4E00\u5171\u6709 ",paraId:77,tocIndex:14},{value:"13",paraId:77,tocIndex:14},{value:" \u4E2A\u9759\u6001\u65B9\u6CD5\u3002\u5982\u679C",paraId:77,tocIndex:14},{value:"target",paraId:77,tocIndex:14},{value:"\u4E0D\u662F\u5BF9\u8C61\u7684\u8BDD\u4F1A\u62A5\u9519\u3002",paraId:77,tocIndex:14},{value:"Reflect.get(target, name, receiver)",paraId:77,tocIndex:14},{value:"Reflect.set(target, name, value, receiver)",paraId:77,tocIndex:14},{value:"Reflect.apply(target, thisArg, args)",paraId:77,tocIndex:14},{value:"Reflect.has(target, name)",paraId:77,tocIndex:14},{value:"Reflect.construct(target, args)",paraId:77,tocIndex:14},{value:"Reflect.deleteProperty(target, name)",paraId:77,tocIndex:14},{value:"Reflect.defineProperty(target, name, desc)",paraId:77,tocIndex:14},{value:"Reflect.ownKeys(target)",paraId:77,tocIndex:14},{value:"Reflect.getOwnPropertyDescriptor(target, name)",paraId:77,tocIndex:14},{value:"Reflect.preventExtensions(target)",paraId:77,tocIndex:14},{value:"Reflect.isExtensible(target)",paraId:77,tocIndex:14},{value:"Reflect.getPrototypeOf(target)",paraId:77,tocIndex:14},{value:"Reflect.setPrototypeOf(target, prototype)",paraId:77,tocIndex:14},{value:"Reflect.get(target, name, receiver)",paraId:78,tocIndex:15},{value:"Reflect.get",paraId:79,tocIndex:15},{value:"\u65B9\u6CD5\u67E5\u627E\u5E76\u8FD4\u56DE",paraId:79,tocIndex:15},{value:"target",paraId:79,tocIndex:15},{value:"\u5BF9\u8C61\u7684",paraId:79,tocIndex:15},{value:"name",paraId:79,tocIndex:15},{value:"\u5C5E\u6027\uFF0C\u5982\u679C\u6CA1\u6709\u8BE5\u5C5E\u6027\uFF0C\u5219\u8FD4\u56DE",paraId:79,tocIndex:15},{value:"undefined",paraId:79,tocIndex:15},{value:"\u3002",paraId:79,tocIndex:15},{value:"\u5982\u679C",paraId:80,tocIndex:15},{value:"name",paraId:80,tocIndex:15},{value:"\u5C5E\u6027\u90E8\u7F72\u4E86\u8BFB\u53D6\u51FD\u6570(",paraId:80,tocIndex:15},{value:"getter",paraId:80,tocIndex:15},{value:")\uFF0C\u5219\u8BFB\u53D6\u51FD\u6570\u7684",paraId:80,tocIndex:15},{value:"this",paraId:80,tocIndex:15},{value:"\u7ED1\u5B9A",paraId:80,tocIndex:15},{value:"receiver",paraId:80,tocIndex:15},{value:"\u3002",paraId:80,tocIndex:15},{value:`const myObject = {
  aa: 1,
  bb: 2,
  get cc() {
    return this.aa + this.bb;
  },
};

const myReceiverObject = {
  aa: 4,
  bb: 4,
};

Reflect.get(myObject, 'cc') // 3
Reflect.get(myObject, 'cc', myReceiverObject) // 8
`,paraId:81,tocIndex:15},{value:"Reflect.set(target, name, value, receiver)",paraId:82,tocIndex:16},{value:"Reflect.set",paraId:83,tocIndex:16},{value:"\u65B9\u6CD5\u8BBE\u7F6E",paraId:83,tocIndex:16},{value:"target",paraId:83,tocIndex:16},{value:"\u5BF9\u8C61\u7684",paraId:83,tocIndex:16},{value:"name",paraId:83,tocIndex:16},{value:"\u5C5E\u6027\u7B49\u4E8E",paraId:83,tocIndex:16},{value:"value",paraId:83,tocIndex:16},{value:"\u3002",paraId:83,tocIndex:16},{value:"\u5982\u679C",paraId:84,tocIndex:16},{value:"name",paraId:84,tocIndex:16},{value:"\u5C5E\u6027\u8BBE\u7F6E\u4E86\u8D4B\u503C\u51FD\u6570(",paraId:84,tocIndex:16},{value:"setter",paraId:84,tocIndex:16},{value:")\uFF0C\u5219\u8D4B\u503C\u51FD\u6570\u7684",paraId:84,tocIndex:16},{value:"this",paraId:84,tocIndex:16},{value:"\u7ED1\u5B9A",paraId:84,tocIndex:16},{value:"receiver",paraId:84,tocIndex:16},{value:"\u3002",paraId:84,tocIndex:16},{value:`const myObject = {
  aa: 4,
  set bb(value) {
    return this.aa = value;
  },
};
const myReceiverObject = {
  aa: 0,
};

Reflect.set(myObject, 'bb', 1);
myObject.aa // 1

Reflect.set(myObject, 'bb', 1, myReceiverObject);
myObject.aa // 4
myReceiverObject.aa // 1
`,paraId:85,tocIndex:16},{value:"Reflect.apply(target, thisArg, args)",paraId:86,tocIndex:17},{value:"Reflect.apply",paraId:87,tocIndex:17},{value:"\u65B9\u6CD5\u7B49\u540C\u4E8E",paraId:87,tocIndex:17},{value:"Function.prototype.apply.call(func, thisArg, args)",paraId:87,tocIndex:17},{value:"\uFF0C\u7528\u4E8E\u7ED1\u5B9Athis\u5BF9\u8C61\u540E\u6267\u884C\u7ED9\u5B9A\u51FD\u6570\u3002",paraId:87,tocIndex:17},{value:"\u4E00\u822C\u6765\u8BF4\uFF0C\u5982\u679C\u8981\u7ED1\u5B9A\u4E00\u4E2A\u51FD\u6570\u7684this\u5BF9\u8C61\uFF0C\u53EF\u4EE5\u8FD9\u6837\u5199",paraId:88,tocIndex:17},{value:"fn.apply(obj, args)",paraId:88,tocIndex:17},{value:"\uFF0C\u4F46\u662F\u5982\u679C\u51FD\u6570\u5B9A\u4E49\u4E86\u81EA\u5DF1\u7684",paraId:88,tocIndex:17},{value:"apply",paraId:88,tocIndex:17},{value:"\u65B9\u6CD5\uFF0C\u5C31\u53EA\u80FD\u5199\u6210",paraId:88,tocIndex:17},{value:"Function.prototype.apply.call(fn, obj, args)",paraId:88,tocIndex:17},{value:"\uFF0C\u91C7\u7528",paraId:88,tocIndex:17},{value:"Reflect",paraId:88,tocIndex:17},{value:"\u5BF9\u8C61\u53EF\u4EE5\u7B80\u5316\u8FD9\u79CD\u64CD\u4F5C\u3002",paraId:88,tocIndex:17},{value:`const ages = [11, 33, 12, 54, 18, 96];

// \u65E7\u5199\u6CD5
const youngest = Math.min.apply(Math, ages);
const oldest = Math.max.apply(Math, ages);
const type = Object.prototype.toString.call(youngest);

// \u65B0\u5199\u6CD5
const youngest = Reflect.apply(Math.min, Math, ages);
const oldest = Reflect.apply(Math.max, Math, ages);
const type = Reflect.apply(Object.prototype.toString, youngest, []);
`,paraId:89,tocIndex:17},{value:"Reflect.has(target, name)",paraId:90,tocIndex:18},{value:"Reflect.has",paraId:91,tocIndex:18},{value:"\u65B9\u6CD5\u5BF9\u5E94",paraId:91,tocIndex:18},{value:"name in obj",paraId:91,tocIndex:18},{value:"\u91CC\u9762\u7684",paraId:91,tocIndex:18},{value:"in",paraId:91,tocIndex:18},{value:"\u8FD0\u7B97\u7B26\u3002",paraId:91,tocIndex:18},{value:`const myObject = {
  aa: 1,
};

// \u65E7\u5199\u6CD5
'aa' in myObject // true

// \u65B0\u5199\u6CD5
Reflect.has(myObject, 'aa') // true
`,paraId:92,tocIndex:18},{value:"Reflect.construct(target, args)",paraId:93,tocIndex:19},{value:"Reflect.construct",paraId:94,tocIndex:19},{value:"\u65B9\u6CD5\u7B49\u540C\u4E8E",paraId:94,tocIndex:19},{value:"new target(...args)",paraId:94,tocIndex:19},{value:"\uFF0C\u8FD9\u63D0\u4F9B\u4E86\u4E00\u79CD\u4E0D\u4F7F\u7528",paraId:94,tocIndex:19},{value:"new",paraId:94,tocIndex:19},{value:"\uFF0C\u6765\u8C03\u7528\u6784\u9020\u51FD\u6570\u7684\u65B9\u6CD5\u3002",paraId:94,tocIndex:19},{value:`function Greeting(name) {
  this.name = name;
}

// new \u7684\u5199\u6CD5
const instance = new Greeting('\u5F20\u4E09');

// Reflect.construct \u7684\u5199\u6CD5
const instance = Reflect.construct(Greeting, ['\u5F20\u4E09']);
`,paraId:95,tocIndex:19},{value:"Reflect.deleteProperty(target, name)",paraId:96,tocIndex:20},{value:"Reflect.deleteProperty",paraId:97,tocIndex:20},{value:"\u65B9\u6CD5\u7B49\u540C\u4E8E",paraId:97,tocIndex:20},{value:"delete obj[name]",paraId:97,tocIndex:20},{value:"\uFF0C\u7528\u4E8E\u5220\u9664\u5BF9\u8C61\u7684\u5C5E\u6027\uFF0C\u8BE5\u65B9\u6CD5\u8FD4\u56DE\u4E00\u4E2A\u5E03\u5C14\u503C\u3002",paraId:97,tocIndex:20},{value:"\u5220\u9664\u6210\u529F\uFF0C\u6216\u8005\u88AB\u5220\u9664\u7684\u5C5E\u6027\u4E0D\u5B58\u5728\uFF0C\u8FD4\u56DE ",paraId:98,tocIndex:20},{value:"true",paraId:98,tocIndex:20},{value:"\u3002",paraId:98,tocIndex:20},{value:"\u5220\u9664\u5931\u8D25\uFF0C\u88AB\u5220\u9664\u7684\u5C5E\u6027\u4F9D\u7136\u5B58\u5728\uFF0C\u8FD4\u56DE ",paraId:98,tocIndex:20},{value:"false",paraId:98,tocIndex:20},{value:"\u3002",paraId:98,tocIndex:20},{value:`const myObj = { aa: '111' };

// \u65E7\u5199\u6CD5
delete myObj.aa;

// \u65B0\u5199\u6CD5
Reflect.deleteProperty(myObj, 'aa');
`,paraId:99,tocIndex:20},{value:"Reflect.defineProperty(target, name, desc)",paraId:100,tocIndex:21},{value:"Reflect.defineProperty",paraId:101,tocIndex:21},{value:"\u65B9\u6CD5\u57FA\u672C\u7B49\u540C\u4E8E",paraId:101,tocIndex:21},{value:"Object.defineProperty",paraId:101,tocIndex:21},{value:"\uFF0C\u7528\u6765\u4E3A\u5BF9\u8C61\u5B9A\u4E49\u5C5E\u6027\u3002",paraId:101,tocIndex:21},{value:"\u8FD9\u4E2A\u65B9\u6CD5\u53EF\u4EE5\u4E0E",paraId:102,tocIndex:21},{value:"Proxy.defineProperty",paraId:102,tocIndex:21},{value:"\u914D\u5408\u4F7F\u7528\u3002",paraId:102,tocIndex:21},{value:`const p = new Proxy({}, {
  defineProperty(target, prop, descriptor) {
    console.log(descriptor);
    return Reflect.defineProperty(target, prop, descriptor);
  }
});

p.aa = '11';
// {value: "11", writable: true, enumerable: true, configurable: true}

p.aa // "11"
`,paraId:103,tocIndex:21},{value:"Reflect.ownKeys(target)",paraId:104,tocIndex:22},{value:"Reflect.ownKeys",paraId:105,tocIndex:22},{value:"\u65B9\u6CD5\u7528\u4E8E\u8FD4\u56DE\u5BF9\u8C61\u7684\u6240\u6709\u5C5E\u6027\uFF0C\u57FA\u672C\u7B49\u540C\u4E8E",paraId:105,tocIndex:22},{value:"Object.getOwnPropertyNames",paraId:105,tocIndex:22},{value:"\u4E0E",paraId:105,tocIndex:22},{value:"Object.getOwnPropertySymbols",paraId:105,tocIndex:22},{value:"\u4E4B\u548C\u3002",paraId:105,tocIndex:22},{value:`const myObject = {
  aa: 1,
  bb: 2,
  [Symbol.for('cc')]: 3,
  [Symbol.for('dd')]: 4,
};

// \u65E7\u5199\u6CD5
Object.getOwnPropertyNames(myObject)
// ['aa', 'bb']

Object.getOwnPropertySymbols(myObject)
//[Symbol(cc), Symbol(dd)]

// \u65B0\u5199\u6CD5
Reflect.ownKeys(myObject)
// ['aa', 'bb', Symbol(cc), Symbol(dd)]
`,paraId:106,tocIndex:22},{value:"Reflect.getOwnPropertyDescriptor(target, name)",paraId:107,tocIndex:23},{value:"Reflect.getOwnPropertyDescriptor",paraId:108,tocIndex:23},{value:"\u57FA\u672C\u7B49\u540C\u4E8E",paraId:108,tocIndex:23},{value:"Object.getOwnPropertyDescriptor",paraId:108,tocIndex:23},{value:"\uFF0C\u7528\u4E8E\u5F97\u5230\u6307\u5B9A\u5C5E\u6027\u7684\u63CF\u8FF0\u5BF9\u8C61\u3002",paraId:108,tocIndex:23},{value:`const myObject = {};
Object.defineProperty(myObject, 'hidden', {
  value: true,
  enumerable: false,
});

// \u65E7\u5199\u6CD5
const theDescriptor = Object.getOwnPropertyDescriptor(myObject, 'hidden');
// {value: true, writable: false, enumerable: false, configurable: false}

// \u65B0\u5199\u6CD5
const theDescriptor = Reflect.getOwnPropertyDescriptor(myObject, 'hidden');
// {value: true, writable: false, enumerable: false, configurable: false}
`,paraId:109,tocIndex:23},{value:"Reflect.preventExtensions(target)",paraId:110,tocIndex:24},{value:"Reflect.preventExtensions",paraId:111,tocIndex:24},{value:"\u5BF9\u5E94",paraId:111,tocIndex:24},{value:"Object.preventExtensions",paraId:111,tocIndex:24},{value:"\u65B9\u6CD5\uFF0C\u7528\u4E8E\u8BA9\u4E00\u4E2A\u5BF9\u8C61\u53D8\u4E3A\u4E0D\u53EF\u6269\u5C55\u3002\u5B83\u8FD4\u56DE\u4E00\u4E2A\u5E03\u5C14\u503C\uFF0C\u8868\u793A\u662F\u5426\u64CD\u4F5C\u6210\u529F\u3002",paraId:111,tocIndex:24},{value:`const myObject = {};

// \u65E7\u5199\u6CD5
Object.preventExtensions(myObject) // {}

// \u65B0\u5199\u6CD5
Reflect.preventExtensions(myObject) // true
`,paraId:112,tocIndex:24},{value:"Reflect.isExtensible(target)",paraId:113,tocIndex:25},{value:"Reflect.isExtensible",paraId:114,tocIndex:25},{value:"\u65B9\u6CD5\u5BF9\u5E94",paraId:114,tocIndex:25},{value:"Object.isExtensible",paraId:114,tocIndex:25},{value:"\uFF0C\u8FD4\u56DE\u4E00\u4E2A\u5E03\u5C14\u503C\uFF0C\u8868\u793A\u5F53\u524D\u5BF9\u8C61\u662F\u5426\u53EF\u6269\u5C55\u3002",paraId:114,tocIndex:25},{value:`const myObject = {};

// \u65E7\u5199\u6CD5
Object.isExtensible(myObject) // true

// \u65B0\u5199\u6CD5
Reflect.isExtensible(myObject) // true
`,paraId:115,tocIndex:25},{value:"Reflect.getPrototypeOf(target)",paraId:116,tocIndex:26},{value:"Reflect.getPrototypeOf",paraId:117,tocIndex:26},{value:"\u65B9\u6CD5\u7528\u4E8E\u8BFB\u53D6\u5BF9\u8C61\u7684",paraId:117,tocIndex:26},{value:"__proto__",paraId:117,tocIndex:26},{value:"\u5C5E\u6027\uFF0C\u5BF9\u5E94",paraId:117,tocIndex:26},{value:"Object.getPrototypeOf(obj)",paraId:117,tocIndex:26},{value:"\u3002",paraId:117,tocIndex:26},{value:"Reflect.getPrototypeOf",paraId:118,tocIndex:26},{value:"\u548C",paraId:118,tocIndex:26},{value:"Object.getPrototypeOf",paraId:118,tocIndex:26},{value:"\u7684\u4E00\u4E2A\u533A\u522B\u662F\uFF0C\u5982\u679C\u53C2\u6570\u4E0D\u662F\u5BF9\u8C61\uFF0C",paraId:118,tocIndex:26},{value:"Object.getPrototypeOf",paraId:118,tocIndex:26},{value:"\u4F1A\u5C06\u8FD9\u4E2A\u53C2\u6570\u8F6C\u4E3A\u5BF9\u8C61\uFF0C\u7136\u540E\u518D\u8FD0\u884C\uFF0C\u800C",paraId:118,tocIndex:26},{value:"Reflect.getPrototypeOf",paraId:118,tocIndex:26},{value:"\u4F1A\u62A5\u9519\u3002",paraId:118,tocIndex:26},{value:`const myObj = new SomeThing();

// \u65E7\u5199\u6CD5
Object.getPrototypeOf(myObj) === SomeThing.prototype;

// \u65B0\u5199\u6CD5
Reflect.getPrototypeOf(myObj) === SomeThing.prototype;
`,paraId:119,tocIndex:26},{value:"Reflect.setPrototypeOf(target, prototype)",paraId:120,tocIndex:27},{value:"Reflect.setPrototypeOf",paraId:121,tocIndex:27},{value:"\u65B9\u6CD5\u7528\u4E8E\u8BBE\u7F6E\u76EE\u6807\u5BF9\u8C61\u7684\u539F\u578B(prototype)\uFF0C\u5BF9\u5E94",paraId:121,tocIndex:27},{value:"Object.setPrototypeOf(obj, newProto)",paraId:121,tocIndex:27},{value:"\u65B9\u6CD5\u3002\u5B83\u8FD4\u56DE\u4E00\u4E2A\u5E03\u5C14\u503C\uFF0C\u8868\u793A\u662F\u5426\u8BBE\u7F6E\u6210\u529F\u3002",paraId:121,tocIndex:27},{value:`const myObj = {};

// \u65E7\u5199\u6CD5
Object.setPrototypeOf(myObj, Array.prototype);

// \u65B0\u5199\u6CD5
Reflect.setPrototypeOf(myObj, Array.prototype);

myObj.length // 0
`,paraId:122,tocIndex:27}];a.d(e,["texts",0,t])})}]);
