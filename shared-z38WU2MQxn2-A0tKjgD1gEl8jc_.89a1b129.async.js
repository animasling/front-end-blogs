"use strict";(self.webpackChunkanima=self.webpackChunkanima||[]).push([[7527],{59495:(function(t,a,n){n.r(a);const e=[{value:"constructor",paraId:0,tocIndex:0},{value:"\u65B9\u6CD5\u662F\u7C7B\u7684\u9ED8\u8BA4\u65B9\u6CD5\uFF0C\u901A\u8FC7",paraId:0,tocIndex:0},{value:"new",paraId:0,tocIndex:0},{value:"\u547D\u4EE4\u751F\u6210\u5BF9\u8C61\u5B9E\u4F8B\u65F6\uFF0C\u81EA\u52A8\u8C03\u7528\u8BE5\u65B9\u6CD5\u3002\u4E00\u4E2A\u7C7B\u5FC5\u987B\u6709",paraId:0,tocIndex:0},{value:"constructor",paraId:0,tocIndex:0},{value:"\u65B9\u6CD5\uFF0C\u5982\u679C\u6CA1\u6709\u663E\u5F0F\u5B9A\u4E49\uFF0C\u4E00\u4E2A\u7A7A\u7684",paraId:0,tocIndex:0},{value:"constructor",paraId:0,tocIndex:0},{value:"\u65B9\u6CD5\u4F1A\u88AB\u9ED8\u8BA4\u6DFB\u52A0\u3002",paraId:0,tocIndex:0},{value:"constructor",paraId:1,tocIndex:0},{value:"\u65B9\u6CD5\u9ED8\u8BA4\u8FD4\u56DE",paraId:1,tocIndex:0},{value:"\u5B9E\u4F8B\u5BF9\u8C61\uFF08\u5373",paraId:1,tocIndex:0},{value:"this",paraId:1,tocIndex:0},{value:"\uFF09",paraId:1,tocIndex:0},{value:"\uFF0C\u5B8C\u5168\u53EF\u4EE5\u6307\u5B9A\u8FD4\u56DE\u53E6\u5916\u4E00\u4E2A\u5BF9\u8C61\u3002",paraId:1,tocIndex:0},{value:`class Foo {
  constructor() {
    return Object.create(null);
  }
}

new Foo() instanceof Foo // false
`,paraId:2,tocIndex:0},{value:"\u5B9E\u4F8B\u7684\u5C5E\u6027\u9664\u975E\u663E\u5F0F\u5B9A\u4E49\u5728\u5176\u672C\u8EAB\uFF08\u5373\u5B9A\u4E49\u5728",paraId:3,tocIndex:1},{value:"this",paraId:3,tocIndex:1},{value:"\u5BF9\u8C61\u4E0A\uFF09\uFF0C\u5426\u5219\u90FD\u662F\u5B9A\u4E49\u5728\u539F\u578B\u4E0A\uFF08\u5373\u5B9A\u4E49\u5728",paraId:3,tocIndex:1},{value:"class",paraId:3,tocIndex:1},{value:"\u4E0A\uFF09\u3002",paraId:3,tocIndex:1},{value:`class Point {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }

  toString() {
    return '(' + this.x + ', ' + this.y + ')';
  }
}
const point = new Point(2, 3);
point.toString() // (2, 3)

point.hasOwnProperty('x') // true
point.hasOwnProperty('y') // true
point.hasOwnProperty('toString') // false
point.__proto__.hasOwnProperty('toString') // true
`,paraId:4,tocIndex:1},{value:"\u7C7B\u7684\u6240\u6709\u5B9E\u4F8B\u5171\u4EAB\u4E00\u4E2A\u539F\u578B\u5BF9\u8C61\u3002",paraId:5,tocIndex:1},{value:`const p1 = new Point(2,3);
const p2 = new Point(3,2);

p1.__proto__ === p2.__proto__ //true
`,paraId:6,tocIndex:1},{value:"\u53EF\u4EE5\u901A\u8FC7\u5B9E\u4F8B\u7684",paraId:7,tocIndex:1},{value:"__proto__",paraId:7,tocIndex:1},{value:"\u5C5E\u6027(\u9690\u5F0F\u539F\u578B)\u4E3A\u201C\u7C7B\u201D\u6DFB\u52A0\u65B9\u6CD5\u3002",paraId:7,tocIndex:1},{value:`const p1 = new Point(2,3);
const p2 = new Point(3,2);

p1.__proto__.printName = function () { return 'Oops' };

p1.printName() // "Oops"
p2.printName() // "Oops"

const p3 = new Point(4,2);
p3.printName() // "Oops"
`,paraId:8,tocIndex:1},{value:"\u5728\u201C\u7C7B\u201D\u7684\u5185\u90E8\u53EF\u4EE5\u4F7F\u7528",paraId:9,tocIndex:2},{value:"get",paraId:9,tocIndex:2},{value:"\u548C",paraId:9,tocIndex:2},{value:"set",paraId:9,tocIndex:2},{value:"\u5173\u952E\u5B57\uFF0C\u5BF9\u67D0\u4E2A\u5C5E\u6027\u8BBE\u7F6E ",paraId:9,tocIndex:2},{value:"\u5B58\u503C\u51FD\u6570",paraId:9,tocIndex:2},{value:" \u548C ",paraId:9,tocIndex:2},{value:"\u53D6\u503C\u51FD\u6570",paraId:9,tocIndex:2},{value:"\uFF0C\u62E6\u622A\u8BE5\u5C5E\u6027\u7684\u5B58\u53D6\u884C\u4E3A\u3002",paraId:9,tocIndex:2},{value:"\u5B58\u503C\u51FD\u6570\u548C\u53D6\u503C\u51FD\u6570\u662F\u8BBE\u7F6E\u5728\u5C5E\u6027\u7684 ",paraId:10,tocIndex:2},{value:"Descriptor",paraId:10,tocIndex:2},{value:" \u5BF9\u8C61\u4E0A\u7684\u3002",paraId:10,tocIndex:2},{value:`class MyClass {
  constructor() {
    // ...
  }
  get prop() {
    return 'getter';
  }
  set prop(value) {
    console.log('setter: '+value);
  }
}

const inst = new MyClass();
inst.prop = 123; // setter: 123
inst.prop // 'getter'
`,paraId:11,tocIndex:2},{value:"\u7C7B\u7684",paraId:12,tocIndex:3},{value:"\u5C5E\u6027\u540D",paraId:12,tocIndex:3},{value:"\uFF0C\u53EF\u4EE5\u91C7\u7528",paraId:12,tocIndex:3},{value:"\u8868\u8FBE\u5F0F",paraId:12,tocIndex:3},{value:"\u3002",paraId:12,tocIndex:3},{value:`const methodName = 'getArea';

class Square {
  constructor(length) {
    // ...
  }

  [methodName]() {
    // ...
  }
}
`,paraId:13,tocIndex:3},{value:"\u4E0E\u51FD\u6570\u4E00\u6837\uFF0C\u7C7B\u4E5F\u53EF\u4EE5\u4F7F\u7528\u8868\u8FBE\u5F0F\u7684\u5F62\u5F0F\u5B9A\u4E49\u3002",paraId:14,tocIndex:4},{value:`const MyClass = class Me {
  getClassName() {
    return Me.name;
  }
};

const inst = new MyClass();
inst.getClassName() // Me
Me.name // ReferenceError: Me is not defined
`,paraId:15,tocIndex:4},{value:"\u8FD9\u4E2A\u7C7B\u7684\u540D\u5B57\u662F ",paraId:16,tocIndex:4},{value:"Me",paraId:16,tocIndex:4},{value:"\uFF0C\u4F46\u662F ",paraId:16,tocIndex:4},{value:"Me",paraId:16,tocIndex:4},{value:" \u53EA\u5728 ",paraId:16,tocIndex:4},{value:"Class",paraId:16,tocIndex:4},{value:" \u7684\u5185\u90E8\u53EF\u7528\uFF0C\u6307\u4EE3\u5F53\u524D\u7C7B\u3002\u5728 ",paraId:16,tocIndex:4},{value:"Class",paraId:16,tocIndex:4},{value:" \u5916\u90E8\uFF0C\u8FD9\u4E2A\u7C7B\u53EA\u80FD\u7528 ",paraId:16,tocIndex:4},{value:"MyClass",paraId:16,tocIndex:4},{value:" \u5F15\u7528\u3002",paraId:16,tocIndex:4},{value:"\u5982\u679C\u7C7B\u7684\u5185\u90E8\u6CA1\u7528\u5230\u7684\u8BDD\uFF0C\u53EF\u4EE5\u7701\u7565 ",paraId:17,tocIndex:4},{value:"Me",paraId:17,tocIndex:4},{value:"\uFF0C\u4E5F\u5C31\u662F\u53EF\u4EE5\u5199\u6210\u4E0B\u9762\u7684\u5F62\u5F0F\u3002",paraId:17,tocIndex:4},{value:`const MyClass = class { /* ... */ };
`,paraId:18,tocIndex:4},{value:"\u91C7\u7528 ",paraId:19,tocIndex:4},{value:"Class",paraId:19,tocIndex:4},{value:" \u8868\u8FBE\u5F0F\uFF0C\u53EF\u4EE5\u5199\u51FA\u7ACB\u5373\u6267\u884C\u7684 ",paraId:19,tocIndex:4},{value:"Class",paraId:19,tocIndex:4},{value:"\u3002",paraId:19,tocIndex:4},{value:`const person = new class {
  constructor(name) {
    this.name = name;
  }

  sayName() {
    console.log(this.name);
  }
}('\u5F20\u4E09');

person.sayName(); // "\u5F20\u4E09"
`,paraId:20,tocIndex:4},{value:"\u9759\u6001\u5C5E\u6027",paraId:21,tocIndex:6},{value:" \u6307\u7684\u662F ",paraId:21,tocIndex:6},{value:"Class",paraId:21,tocIndex:6},{value:" \u672C\u8EAB\u7684\u5C5E\u6027\uFF0C\u5373 ",paraId:21,tocIndex:6},{value:"Class.propName",paraId:21,tocIndex:6},{value:"\uFF0C\u800C\u4E0D\u662F\u5B9A\u4E49\u5728\u5B9E\u4F8B\u5BF9\u8C61\uFF08",paraId:21,tocIndex:6},{value:"this",paraId:21,tocIndex:6},{value:"\uFF09\u4E0A\u7684\u5C5E\u6027\u3002",paraId:21,tocIndex:6},{value:`class MyClass {
  static myStaticProp = 42;

  constructor() {
    console.log(MyClass.myStaticProp); // 42
  }
}
`,paraId:22,tocIndex:6},{value:"\u9759\u6001\u65B9\u6CD5",paraId:23,tocIndex:7},{value:" \u6307\u7684\u662F ",paraId:23,tocIndex:7},{value:"Class",paraId:23,tocIndex:7},{value:" \u672C\u8EAB\u7684\u65B9\u6CD5\uFF0C\u5373 ",paraId:23,tocIndex:7},{value:"Class.method()",paraId:23,tocIndex:7},{value:"\u3002",paraId:23,tocIndex:7},{value:"\u7C7B\u76F8\u5F53\u4E8E\u5B9E\u4F8B\u7684\u539F\u578B\uFF0C\u6240\u6709\u5728\u7C7B\u4E2D\u5B9A\u4E49\u7684\u65B9\u6CD5\uFF0C\u90FD\u4F1A\u88AB\u5B9E\u4F8B\u7EE7\u627F\uFF0C\u4F46 ",paraId:24,tocIndex:7},{value:"\u9759\u6001\u65B9\u6CD5",paraId:24,tocIndex:7},{value:" \u4E0D\u4F1A\u88AB\u5B9E\u4F8B\u7EE7\u627F\uFF0C\u800C\u662F\u76F4\u63A5\u901A\u8FC7\u7C7B\u6765\u8C03\u7528\u3002",paraId:24,tocIndex:7},{value:`class Foo {
  static classMethod() {
    return 'hello';
  }
}

Foo.classMethod() // 'hello'

const foo = new Foo();
foo.classMethod()  // TypeError: foo.classMethod is not a function
`,paraId:25,tocIndex:7},{value:"\u5982\u679C ",paraId:26,tocIndex:8},{value:"\u9759\u6001\u65B9\u6CD5",paraId:26,tocIndex:8},{value:" \u5305\u542B",paraId:26,tocIndex:8},{value:"this",paraId:26,tocIndex:8},{value:"\u5173\u952E\u5B57\uFF0C\u8FD9\u4E2A",paraId:26,tocIndex:8},{value:"this",paraId:26,tocIndex:8},{value:"\u6307\u7684\u662F",paraId:26,tocIndex:8},{value:"\u7C7B",paraId:26,tocIndex:8},{value:"\uFF0C\u800C\u4E0D\u662F\u5B9E\u4F8B\u3002",paraId:26,tocIndex:8},{value:`class Foo {
  static bar() {
    this.baz();
  }
  static baz() {
    console.log('hello');
  }
  baz() {
    console.log('world');
  }
}

Foo.bar() // hello
`,paraId:27,tocIndex:8},{value:"\u7236\u7C7B\u7684 ",paraId:28,tocIndex:9},{value:"\u9759\u6001\u65B9\u6CD5",paraId:28,tocIndex:9},{value:" \u53EF\u4EE5\u88AB\u5B50\u7C7B\u7EE7\u627F\u3002",paraId:28,tocIndex:9},{value:`class Foo {
  static classMethod() {
    return 'hello';
  }
}

class Bar extends Foo {
}

Bar.classMethod() // 'hello'
`,paraId:29,tocIndex:9},{value:"\u9759\u6001\u65B9\u6CD5",paraId:30,tocIndex:10},{value:" \u4E5F\u662F\u53EF\u4EE5\u4ECE",paraId:30,tocIndex:10},{value:"super",paraId:30,tocIndex:10},{value:"\u5BF9\u8C61\u4E0A\u8C03\u7528\u7684\u3002",paraId:30,tocIndex:10},{value:`class Foo {
  static classMethod() {
    return 'hello';
  }
}

class Bar extends Foo {
  static classMethod() {
    return super.classMethod() + ', too';
  }
}

Bar.classMethod() // "hello, too"
`,paraId:31,tocIndex:10},{value:"\u5373",paraId:32,tocIndex:11},{value:"\u53EA\u80FD\u5728\u7C7B\u7684\u5185\u90E8\u8BBF\u95EE\u7684\u5C5E\u6027\u548C\u65B9\u6CD5",paraId:32,tocIndex:11},{value:"\uFF0C\u5916\u90E8\u4E0D\u80FD\u8BBF\u95EE\u3002\u5728\u5C5E\u6027\u540D\u548C\u65B9\u6CD5\u540D\u4E4B\u524D\uFF0C\u4F7F\u7528 ",paraId:32,tocIndex:11},{value:"#",paraId:32,tocIndex:11},{value:" \u8868\u793A\u3002",paraId:32,tocIndex:11},{value:`class Foo {
  #a = 'a';
  #b = 'b';
  #sum() {
    return this.#a + this.#b;
  }
  printSum() {
    console.log(this.#a + this.#b);
  }
}
const foo = new Foo();
foo.printSum(); // ab
foo.#sum(); // Uncaught Error: Cannot read private member #sum from an object whose class did not declare it
foo.#a; // Uncaught SyntaxError ....
`,paraId:33,tocIndex:11},{value:"\u4F46\u662F\u4F60\u5C06 ",paraId:34,tocIndex:11},{value:"foo.#a",paraId:34,tocIndex:11},{value:" \u6216\u662F ",paraId:34,tocIndex:11},{value:"foo.#sum()",paraId:34,tocIndex:11},{value:"\u653E\u5728 ",paraId:34,tocIndex:11},{value:"Chrome",paraId:34,tocIndex:11},{value:" \u63A7\u5236\u53F0\u4E2D\u6267\u884C\u65F6\uFF0C\u53D1\u73B0\u53EF\u4EE5\u8BBF\u95EE\u5230\u503C\u3002\u8FD9\u65F6\u56E0\u4E3A\u4ECE",paraId:34,tocIndex:11},{value:"Chrome111",paraId:34,tocIndex:11},{value:"\u5F00\u59CB\uFF0C\u5F00\u53D1\u8005\u5DE5\u5177\u53EF\u4EE5\u8BFB\u53D6\u79C1\u6709\u5C5E\u6027\u3002",paraId:34,tocIndex:11},{value:"Chrome",paraId:34,tocIndex:11},{value:"\u56E2\u961F\u8BA4\u4E3A\u8FD9\u6837\u65B9\u4FBF\u8C03\u8BD5\u3002",paraId:34,tocIndex:11},{value:"\u79C1\u6709\u5C5E\u6027",paraId:35,tocIndex:12},{value:" \u4E0D\u9650\u4E8E\u4ECE",paraId:35,tocIndex:12},{value:"this",paraId:35,tocIndex:12},{value:"\u5F15\u7528\uFF0C\u53EA\u8981\u662F\u5728\u7C7B\u7684\u5185\u90E8\uFF0C\u5B9E\u4F8B\u4E5F\u53EF\u4EE5\u5F15\u7528 ",paraId:35,tocIndex:12},{value:"\u79C1\u6709\u5C5E\u6027",paraId:35,tocIndex:12},{value:"\u3002",paraId:35,tocIndex:12},{value:`class Foo {
  #privateValue = 42;
  static getPrivateValue(foo) {
    return foo.#privateValue;
  }
}

Foo.getPrivateValue(new Foo()); // 42
`,paraId:36,tocIndex:12},{value:"\u79C1\u6709\u5C5E\u6027",paraId:37,tocIndex:12},{value:" \u548C ",paraId:37,tocIndex:12},{value:"\u79C1\u6709\u65B9\u6CD5",paraId:37,tocIndex:12},{value:" \u524D\u9762\uFF0C\u4E5F\u53EF\u4EE5\u52A0\u4E0A",paraId:37,tocIndex:12},{value:"static",paraId:37,tocIndex:12},{value:"\u5173\u952E\u5B57\uFF0C\u8868\u793A\u8FD9\u662F\u4E00\u4E2A\u9759\u6001\u7684 ",paraId:37,tocIndex:12},{value:"\u79C1\u6709\u5C5E\u6027",paraId:37,tocIndex:12},{value:" \u6216 ",paraId:37,tocIndex:12},{value:"\u79C1\u6709\u65B9\u6CD5",paraId:37,tocIndex:12},{value:" \u3002",paraId:37,tocIndex:12},{value:`class FakeMath {
  static PI = 22 / 7;
  static #totallyRandomNumber = 4;

  static #computeRandomNumber() {
    return FakeMath.#totallyRandomNumber;
  }

  static random() {
    console.log('I heard you like random numbers\u2026')
    return FakeMath.#computeRandomNumber();
  }
}

FakeMath.PI // 3.142857142857143
FakeMath.random()
// I heard you like random numbers\u2026
// 4
FakeMath.#totallyRandomNumber // \u62A5\u9519
FakeMath.#computeRandomNumber() // \u62A5\u9519
`,paraId:38,tocIndex:12},{value:"\u8BE5\u5C5E\u6027\u4E00\u822C\u7528\u5728\u6784\u9020\u51FD\u6570\u4E4B\u4E2D\uFF0C\u8FD4\u56DE ",paraId:39,tocIndex:13},{value:"new",paraId:39,tocIndex:13},{value:"\u547D\u4EE4\u4F5C\u7528\u4E8E\u7684\u90A3\u4E2A\u6784\u9020\u51FD\u6570",paraId:39,tocIndex:13},{value:"\u3002",paraId:39,tocIndex:13},{value:"\u5982\u679C\u6784\u9020\u51FD\u6570\u4E0D\u662F\u901A\u8FC7",paraId:40,tocIndex:13},{value:"new",paraId:40,tocIndex:13},{value:"\u547D\u4EE4\u6216",paraId:40,tocIndex:13},{value:"Reflect.construct()",paraId:40,tocIndex:13},{value:"\u8C03\u7528\u7684\uFF0C",paraId:40,tocIndex:13},{value:"new.target",paraId:40,tocIndex:13},{value:"\u4F1A\u8FD4\u56DE",paraId:40,tocIndex:13},{value:"undefined",paraId:40,tocIndex:13},{value:"\uFF0C\u56E0\u6B64\u8FD9\u4E2A\u5C5E\u6027\u53EF\u4EE5\u7528\u6765\u786E\u5B9A\u6784\u9020\u51FD\u6570\u662F\u600E\u4E48\u8C03\u7528\u7684\u3002",paraId:40,tocIndex:13},{value:`function Person(name) {
  if (new.target !== undefined) {
    this.name = name;
  } else {
    throw new Error('\u5FC5\u987B\u4F7F\u7528 new \u547D\u4EE4\u751F\u6210\u5B9E\u4F8B');
  }
}

// \u53E6\u4E00\u79CD\u5199\u6CD5
function Person(name) {
  if (new.target === Person) {
    this.name = name;
  } else {
    throw new Error('\u5FC5\u987B\u4F7F\u7528 new \u547D\u4EE4\u751F\u6210\u5B9E\u4F8B');
  }
}

const person = new Person('\u5F20\u4E09'); // \u6B63\u786E
const notAPerson = Person.call(person, '\u5F20\u4E09');  // Uncaught Error: \u5FC5\u987B\u4F7F\u7528 new \u547D\u4EE4\u751F\u6210\u5B9E\u4F8B
`,paraId:41,tocIndex:13},{value:"\u9700\u8981\u6CE8\u610F\u7684\u662F\uFF0C\u5B50\u7C7B\u7EE7\u627F\u7236\u7C7B\u65F6\uFF0C",paraId:42,tocIndex:13},{value:"new.target",paraId:42,tocIndex:13},{value:"\u4F1A\u8FD4\u56DE\u5B50\u7C7B\u3002",paraId:42,tocIndex:13},{value:`class Rectangle {
  constructor(length, width) {
    console.log(new.target === Rectangle);
    // ...
  }
}

class Square extends Rectangle {
  constructor(length, width) {
    super(length, width);
  }
}

const obj = new Square(3, 2); // \u8F93\u51FA false
`,paraId:43,tocIndex:13},{value:"\u5229\u7528\u8FD9\u4E2A\u7279\u70B9\uFF0C\u53EF\u4EE5\u5199\u51FA\u4E0D\u80FD\u72EC\u7ACB\u4F7F\u7528\u3001\u5FC5\u987B\u7EE7\u627F\u540E\u624D\u80FD\u4F7F\u7528\u7684\u7C7B\u3002",paraId:44,tocIndex:14},{value:`class Shape {
  constructor() {
    if (new.target === Shape) {
      throw new Error('\u672C\u7C7B\u4E0D\u80FD\u5B9E\u4F8B\u5316');
    }
  }
}

class Rectangle extends Shape {
  constructor(length, width) {
    super();
    // ...
  }
}

const x = new Shape();  // \u62A5\u9519
const y = new Rectangle(3, 4);  // \u6B63\u786E
`,paraId:45,tocIndex:14},{value:"\u5B9E\u4F8B\u5C5E\u6027",paraId:46,tocIndex:15},{value:"\u9664\u4E86\u5B9A\u4E49\u5728",paraId:46,tocIndex:15},{value:"constructor()",paraId:46,tocIndex:15},{value:"\u65B9\u6CD5\u91CC\u9762\u7684**",paraId:46,tocIndex:15},{value:"this",paraId:46,tocIndex:15},{value:"\u4E0A\u9762**\uFF0C\u4E5F\u53EF\u4EE5\u5B9A\u4E49\u5728",paraId:46,tocIndex:15},{value:"\u7C7B\u7684\u6700\u9876\u5C42",paraId:46,tocIndex:15},{value:"\u3002",paraId:46,tocIndex:15},{value:`// \u7B2C\u4E00\u79CD
class IncreasingCounter {
  constructor() {
    this._count = 0;
  }
  get value() {
    console.log('Getting the current value!');
    return this._count;
  }
  increment() {
    this._count++;
  }
}
// \u7B2C\u4E8C\u79CD
class IncreasingCounter {
  _count = 0;
  get value() {
    console.log('Getting the current value!');
    return this._count;
  }
  increment() {
    this._count++;
  }
}
`,paraId:47,tocIndex:15},{value:"constructor",paraId:48,tocIndex:16},{value:"\u65B9\u6CD5\u548C",paraId:48,tocIndex:16},{value:"toString",paraId:48,tocIndex:16},{value:"\u65B9\u6CD5\u4E4B\u4E2D\uFF0C\u90FD\u51FA\u73B0\u4E86 ",paraId:48,tocIndex:16},{value:"super",paraId:48,tocIndex:16},{value:"\u5173\u952E\u5B57",paraId:48,tocIndex:16},{value:"\uFF0C\u5B83\u5728\u8FD9\u91CC",paraId:48,tocIndex:16},{value:"\u8868\u793A\u7236\u7C7B\u7684\u6784\u9020\u51FD\u6570\uFF0C\u7528\u6765\u65B0\u5EFA\u7236\u7C7B\u7684",paraId:48,tocIndex:16},{value:"this",paraId:48,tocIndex:16},{value:"\u5BF9\u8C61",paraId:48,tocIndex:16},{value:"\u3002",paraId:48,tocIndex:16},{value:`class ColorPoint extends Point {
  constructor(x, y, color) {
    super(x, y); // \u8C03\u7528\u7236\u7C7B\u7684constructor(x, y)
    this.color = color;
  }

  toString() {
    return this.color + ' ' + super.toString(); // \u8C03\u7528\u7236\u7C7B\u7684toString()
  }
}
`,paraId:49,tocIndex:16},{value:"\u5B50\u7C7B\u5FC5\u987B\u5728",paraId:50,tocIndex:16},{value:"constructor",paraId:50,tocIndex:16},{value:"\u65B9\u6CD5\u4E2D\u8C03\u7528",paraId:50,tocIndex:16},{value:"super",paraId:50,tocIndex:16},{value:`\u65B9\u6CD5\u3002
`,paraId:50,tocIndex:16},{value:"1. \u5148\u5C06\u7236\u7C7B\u5B9E\u4F8B\u5BF9\u8C61\u7684\u5C5E\u6027\u548C\u65B9\u6CD5\uFF0C\u52A0\u5230",paraId:50,tocIndex:16},{value:"this",paraId:50,tocIndex:16},{value:`\u5BF9\u8C61\u4E0A\u9762\uFF0C
`,paraId:50,tocIndex:16},{value:"2. \u7136\u540E\u518D\u7528\u5B50\u7C7B\u7684\u6784\u9020\u51FD\u6570\u4FEE\u6539",paraId:50,tocIndex:16},{value:"this",paraId:50,tocIndex:16},{value:`\u5BF9\u8C61\u3002
`,paraId:50,tocIndex:16},{value:"\u5982\u679C\u4E0D\u8C03\u7528",paraId:50,tocIndex:16},{value:"super",paraId:50,tocIndex:16},{value:"\u65B9\u6CD5\uFF0C\u5B50\u7C7B\u5C31\u5F97\u4E0D\u5230",paraId:50,tocIndex:16},{value:"this",paraId:50,tocIndex:16},{value:"\u5BF9\u8C61\uFF0C\u4ECE\u800C\u4E0D\u80FD\u4F7F\u7528",paraId:50,tocIndex:16},{value:"this",paraId:50,tocIndex:16},{value:"\u5173\u952E\u5B57\u3002",paraId:50,tocIndex:16},{value:"\u6211\u4EEC\u53EF\u4EE5\u901A\u8FC7",paraId:51,tocIndex:16},{value:"Object.getPrototypeOf",paraId:51,tocIndex:16},{value:"\u65B9\u6CD5\u4ECE\u5B50\u7C7B\u4E0A\u83B7\u53D6\u7236\u7C7B\u3002",paraId:51,tocIndex:16},{value:`Object.getPrototypeOf(ColorPoint) === Point  // true
`,paraId:52,tocIndex:16},{value:"super",paraId:53,tocIndex:17},{value:"\u8FD9\u4E2A\u5173\u952E\u5B57\uFF0C\u65E2\u53EF\u4EE5",paraId:53,tocIndex:17},{value:"\u5F53\u4F5C\u51FD\u6570",paraId:53,tocIndex:17},{value:"\u4F7F\u7528\uFF0C\u4E5F\u53EF\u4EE5",paraId:53,tocIndex:17},{value:"\u5F53\u4F5C\u5BF9\u8C61",paraId:53,tocIndex:17},{value:"\u4F7F\u7528\u3002\u5728\u8FD9\u4E24\u79CD\u60C5\u51B5\u4E0B\uFF0C\u5B83\u7684\u7528\u6CD5\u5B8C\u5168\u4E0D\u540C\u3002",paraId:53,tocIndex:17},{value:"\u4EE3\u8868",paraId:54,tocIndex:18},{value:"\u7236\u7C7B\u7684\u6784\u9020\u51FD\u6570",paraId:54,tocIndex:18},{value:"\uFF0C\u53EA\u80FD\u7528\u5728\u5B50\u7C7B\u7684\u6784\u9020\u51FD\u6570\u4E4B\u4E2D\u3002",paraId:54,tocIndex:18},{value:`class A {
  constructor() {
    console.log(new.target.name);
  }
}
class B extends A {
  constructor() {
    super();
  }
}
new A() // A
new B() // B

`,paraId:55,tocIndex:18},{value:"super",paraId:56,tocIndex:18},{value:"\u867D\u7136\u4EE3\u8868\u4E86\u7236\u7C7B ",paraId:56,tocIndex:18},{value:"A",paraId:56,tocIndex:18},{value:" \u7684\u6784\u9020\u51FD\u6570\uFF0C\u4F46\u662F\u8FD4\u56DE\u7684\u662F\u5B50\u7C7B ",paraId:56,tocIndex:18},{value:"B",paraId:56,tocIndex:18},{value:" \u7684\u5B9E\u4F8B\uFF0C\u5373",paraId:56,tocIndex:18},{value:"super",paraId:56,tocIndex:18},{value:"\u5185\u90E8\u7684",paraId:56,tocIndex:18},{value:"this",paraId:56,tocIndex:18},{value:"\u6307\u7684\u662F ",paraId:56,tocIndex:18},{value:"B",paraId:56,tocIndex:18},{value:" \u7684\u5B9E\u4F8B\uFF0C\u56E0\u6B64",paraId:56,tocIndex:18},{value:"super()",paraId:56,tocIndex:18},{value:"\u5728\u8FD9\u91CC\u76F8\u5F53\u4E8E",paraId:56,tocIndex:18},{value:"A.prototype.constructor.call(this)",paraId:56,tocIndex:18},{value:"\u3002",paraId:56,tocIndex:18},{value:"super",paraId:57,tocIndex:19},{value:"\u4F5C\u4E3A\u5BF9\u8C61\u65F6:",paraId:57,tocIndex:19},{value:"\u5728",paraId:58,tocIndex:19},{value:"\u666E\u901A\u65B9\u6CD5",paraId:58,tocIndex:19},{value:"\u4E2D\uFF0C\u6307\u5411",paraId:58,tocIndex:19},{value:"\u7236\u7C7B\u7684\u539F\u578B\u5BF9\u8C61",paraId:58,tocIndex:19},{value:"\u3002",paraId:58,tocIndex:19},{value:"\u5728",paraId:58,tocIndex:19},{value:"\u9759\u6001\u65B9\u6CD5",paraId:58,tocIndex:19},{value:"\u4E2D\uFF0C\u6307\u5411",paraId:58,tocIndex:19},{value:"\u7236\u7C7B",paraId:58,tocIndex:19},{value:"\u3002",paraId:58,tocIndex:19},{value:`class A {
  p() {
    return 2;
  }
}

class B extends A {
  constructor() {
    super();
    console.log(super.p()); // 2
  }
}

const b = new B();
`,paraId:59,tocIndex:19},{value:"\u7531\u4E8E",paraId:60,tocIndex:19},{value:"super",paraId:60,tocIndex:19},{value:"\u6307\u5411\u7236\u7C7B\u7684\u539F\u578B\u5BF9\u8C61\uFF0C\u6240\u4EE5 ",paraId:60,tocIndex:19},{value:"\u5B9A\u4E49\u5728\u7236\u7C7B\u5B9E\u4F8B\u4E0A\u7684\u65B9\u6CD5\u6216\u5C5E\u6027\uFF0C\u662F\u65E0\u6CD5\u901A\u8FC7",paraId:60,tocIndex:19},{value:"super",paraId:60,tocIndex:19},{value:"\u8C03\u7528\u7684",paraId:60,tocIndex:19},{value:"\u3002",paraId:60,tocIndex:19},{value:`class A {
  constructor() {
    this.p = 2;
  }
}

class B extends A {
  get m() {
    return super.p;
  }
}

const b = new B();
b.m // undefined
`,paraId:61,tocIndex:19},{value:"\u5728\u5B50\u7C7B\u666E\u901A\u65B9\u6CD5\u4E2D\u901A\u8FC7",paraId:62,tocIndex:19},{value:"super",paraId:62,tocIndex:19},{value:"\u8C03\u7528\u7236\u7C7B\u7684\u65B9\u6CD5\u65F6\uFF0C\u65B9\u6CD5\u5185\u90E8\u7684 ",paraId:62,tocIndex:19},{value:"this",paraId:62,tocIndex:19},{value:"\u6307\u5411\u5F53\u524D\u7684\u5B50\u7C7B\u5B9E\u4F8B",paraId:62,tocIndex:19},{value:"\u3002",paraId:62,tocIndex:19},{value:`class A {
  constructor() {
    this.x = 1;
  }
  print() {
    console.log(this.x);
  }
}

class B extends A {
  constructor() {
    super();
    this.x = 2;
  }
  m() {
    super.print();
  }
}

const b = new B();
b.m() // 2
`,paraId:63,tocIndex:19},{value:"\u7531\u4E8E",paraId:64,tocIndex:19},{value:"this",paraId:64,tocIndex:19},{value:"\u6307\u5411\u5B50\u7C7B\u5B9E\u4F8B\uFF0C\u6240\u4EE5\u5982\u679C\u901A\u8FC7",paraId:64,tocIndex:19},{value:"super",paraId:64,tocIndex:19},{value:"\u5BF9\u67D0\u4E2A\u5C5E\u6027\u8D4B\u503C\uFF0C\u8FD9\u65F6",paraId:64,tocIndex:19},{value:"super",paraId:64,tocIndex:19},{value:"\u5C31\u662F",paraId:64,tocIndex:19},{value:"this",paraId:64,tocIndex:19},{value:"\uFF0C",paraId:64,tocIndex:19},{value:"\u8D4B\u503C\u7684\u5C5E\u6027\u4F1A\u53D8\u6210\u5B50\u7C7B\u5B9E\u4F8B\u7684\u5C5E\u6027",paraId:64,tocIndex:19},{value:"\u3002",paraId:64,tocIndex:19},{value:`class A {
  constructor() {
    this.x = 1;
  }
}

class B extends A {
  constructor() {
    super();
    this.x = 2;
    super.x = 3;
    console.log(super.x); // undefined
    console.log(this.x); // 3
  }
}

const b = new B();
`,paraId:65,tocIndex:19},{value:"\u5982\u679C",paraId:66,tocIndex:19},{value:"super",paraId:66,tocIndex:19},{value:"\u4F5C\u4E3A\u5BF9\u8C61\uFF0C\u7528\u5728\u9759\u6001\u65B9\u6CD5\u4E4B\u4E2D\uFF0C\u8FD9\u65F6 ",paraId:66,tocIndex:19},{value:"super",paraId:66,tocIndex:19},{value:"\u5C06\u6307\u5411\u7236\u7C7B",paraId:66,tocIndex:19},{value:"\uFF0C\u800C\u4E0D\u662F\u7236\u7C7B\u7684\u539F\u578B\u5BF9\u8C61\u3002",paraId:66,tocIndex:19},{value:`class Parent {
  static myMethod(msg) {
    console.log('static', msg);
  }

  myMethod(msg) {
    console.log('instance', msg);
  }
}

class Child extends Parent {
  static myMethod(msg) {
    super.myMethod(msg);
  }

  myMethod(msg) {
    super.myMethod(msg);
  }
}

Child.myMethod(1); // static 1

const child = new Child();
child.myMethod(2); // instance 2
`,paraId:67,tocIndex:19},{value:"\u53E6\u5916\uFF0C\u5728\u5B50\u7C7B\u7684\u9759\u6001\u65B9\u6CD5\u4E2D\u901A\u8FC7",paraId:68,tocIndex:19},{value:"super",paraId:68,tocIndex:19},{value:"\u8C03\u7528\u7236\u7C7B\u7684\u65B9\u6CD5\u65F6\uFF0C\u65B9\u6CD5\u5185\u90E8\u7684",paraId:68,tocIndex:19},{value:"this",paraId:68,tocIndex:19},{value:"\u6307\u5411",paraId:68,tocIndex:19},{value:"\u5F53\u524D\u7684\u5B50\u7C7B",paraId:68,tocIndex:19},{value:"\uFF0C\u800C\u4E0D\u662F\u5B50\u7C7B\u7684\u5B9E\u4F8B\u3002",paraId:68,tocIndex:19},{value:`class A {
  constructor() {
    this.x = 1;
  }
  static print() {
    console.log(this.x);
  }
}

class B extends A {
  constructor() {
    super();
    this.x = 2;
  }
  static m() {
    super.print();
  }
}

B.x = 3;
B.m() // 3
`,paraId:69,tocIndex:19},{value:"Class",paraId:70,tocIndex:20},{value:" \u4F5C\u4E3A\u6784\u9020\u51FD\u6570\u7684\u8BED\u6CD5\u7CD6\uFF0C\u540C\u65F6\u6709",paraId:70,tocIndex:20},{value:"prototype",paraId:70,tocIndex:20},{value:"\u5C5E\u6027(\u663E\u5F0F\u539F\u578B)\u548C",paraId:70,tocIndex:20},{value:"__proto__",paraId:70,tocIndex:20},{value:"\u5C5E\u6027(\u9690\u5F0F\u539F\u578B)\uFF0C\u56E0\u6B64\u540C\u65F6\u5B58\u5728\u4E24\u6761\u7EE7\u627F\u94FE\u3002",paraId:70,tocIndex:20},{value:"\u5B50\u7C7B\u7684",paraId:71,tocIndex:20},{value:"__proto__",paraId:71,tocIndex:20},{value:"\u5C5E\u6027\uFF0C\u8868\u793A",paraId:71,tocIndex:20},{value:"\u6784\u9020\u51FD\u6570",paraId:71,tocIndex:20},{value:"\u7684\u7EE7\u627F\uFF0C\u603B\u662F\u6307\u5411",paraId:71,tocIndex:20},{value:"\u7236\u7C7B",paraId:71,tocIndex:20},{value:"\u3002",paraId:71,tocIndex:20},{value:"\u5B50\u7C7B",paraId:71,tocIndex:20},{value:"prototype",paraId:71,tocIndex:20},{value:"\u5C5E\u6027\u7684",paraId:71,tocIndex:20},{value:"__proto__",paraId:71,tocIndex:20},{value:"\u5C5E\u6027\uFF0C\u8868\u793A",paraId:71,tocIndex:20},{value:"\u65B9\u6CD5",paraId:71,tocIndex:20},{value:"\u7684\u7EE7\u627F\uFF0C\u603B\u662F\u6307\u5411",paraId:71,tocIndex:20},{value:"\u7236\u7C7B\u7684",paraId:71,tocIndex:20},{value:"prototype",paraId:71,tocIndex:20},{value:"\u5C5E\u6027",paraId:71,tocIndex:20},{value:"\u3002",paraId:71,tocIndex:20},{value:`class A {
}

class B extends A {
}

B.__proto__ === A // true
B.prototype.__proto__ === A.prototype // true

// B\u7684\u5B9E\u4F8B \u7EE7\u627F A\u7684\u5B9E\u4F8B
Object.setPrototypeOf(B.prototype, A.prototype);

// B \u7EE7\u627F A \u7684\u9759\u6001\u5C5E\u6027
Object.setPrototypeOf(B, A);

const b = new B();
`,paraId:72,tocIndex:20},{value:"Object.setPrototypeOf",paraId:73,tocIndex:20},{value:"\u65B9\u6CD5\u7684\u5B9E\u73B0\u3002",paraId:73,tocIndex:20},{value:`Object.setPrototypeOf = function (obj, proto) {
  obj.__proto__ = proto;
  return obj;
}
`,paraId:74,tocIndex:20},{value:`Object.setPrototypeOf(B.prototype, A.prototype);
// \u7B49\u540C\u4E8E
B.prototype.__proto__ = A.prototype;

Object.setPrototypeOf(B, A);
// \u7B49\u540C\u4E8E
B.__proto__ = A;
`,paraId:75,tocIndex:20},{value:`class A {
}

A.__proto__ === Function.prototype // true
A.prototype.__proto__ === Object.prototype // true
`,paraId:76,tocIndex:20},{value:"\u5B50\u7C7B\u5B9E\u4F8B\u7684",paraId:77,tocIndex:21},{value:"__proto__",paraId:77,tocIndex:21},{value:"\u5C5E\u6027\u7684",paraId:77,tocIndex:21},{value:"__proto__",paraId:77,tocIndex:21},{value:"\u5C5E\u6027\uFF0C\u6307\u5411\u7236\u7C7B\u5B9E\u4F8B\u7684",paraId:77,tocIndex:21},{value:"__proto__",paraId:77,tocIndex:21},{value:"\u5C5E\u6027\u3002",paraId:77,tocIndex:21},{value:`const p1 = new Point(2, 3);
const p2 = new ColorPoint(2, 3, 'red');

p2.__proto__ === p1.__proto__ // false
p2.__proto__.__proto__ === p1.__proto__ // true
`,paraId:78,tocIndex:21},{value:"\u539F\u751F\u6784\u9020\u51FD\u6570",paraId:79,tocIndex:22},{value:"\u662F\u6307\u8BED\u8A00",paraId:79,tocIndex:22},{value:"\u5185\u7F6E\u7684\u6784\u9020\u51FD\u6570",paraId:79,tocIndex:22},{value:"\uFF0C\u901A\u5E38\u7528\u6765\u751F\u6210\u6570\u636E\u7ED3\u6784\u3002\u5927\u81F4\u6709\u4E0B\u9762\u8FD9\u4E9B:",paraId:79,tocIndex:22},{value:"Boolean()",paraId:80,tocIndex:22},{value:"Number()",paraId:80,tocIndex:22},{value:"String()",paraId:80,tocIndex:22},{value:"Array()",paraId:80,tocIndex:22},{value:"Date()",paraId:80,tocIndex:22},{value:"Function()",paraId:80,tocIndex:22},{value:"RegExp()",paraId:80,tocIndex:22},{value:"Error()",paraId:80,tocIndex:22},{value:"Object()",paraId:80,tocIndex:22},{value:"ES6",paraId:81,tocIndex:22},{value:" \u5141\u8BB8\u7EE7\u627F\u539F\u751F\u6784\u9020\u51FD\u6570\u5B9A\u4E49\u5B50\u7C7B\uFF0C\u56E0\u4E3A ",paraId:81,tocIndex:22},{value:"ES6",paraId:81,tocIndex:22},{value:" \u662F\u5148\u65B0\u5EFA\u7236\u7C7B\u7684\u5B9E\u4F8B\u5BF9\u8C61",paraId:81,tocIndex:22},{value:"this",paraId:81,tocIndex:22},{value:"\uFF0C\u7136\u540E\u518D\u7528\u5B50\u7C7B\u7684\u6784\u9020\u51FD\u6570\u4FEE\u9970",paraId:81,tocIndex:22},{value:"this",paraId:81,tocIndex:22},{value:"\uFF0C\u4F7F\u5F97\u7236\u7C7B\u7684\u6240\u6709\u884C\u4E3A\u90FD\u53EF\u4EE5\u7EE7\u627F\u3002",paraId:81,tocIndex:22},{value:`class MyArray extends Array {
  constructor(...args) {
    super(...args);
  }
}

const arr = new MyArray();
arr[0] = 12;
arr.length // 1

arr.length = 0;
arr[0] // undefined
`,paraId:82,tocIndex:22},{value:"\u53EF\u4EE5\u5C06\u591A\u4E2A\u5BF9\u8C61\u5408\u6210\u4E3A\u4E00\u4E2A\u7C7B\u3002\u4F7F\u7528\u7684\u65F6\u5019\uFF0C\u53EA\u8981\u7EE7\u627F\u8FD9\u4E2A\u7C7B\u5373\u53EF\u3002",paraId:83,tocIndex:23},{value:`function mix(...mixins) {
  class Mix {
    constructor() {
      for (const mixin of mixins) {
        copyProperties(this, new mixin()); // \u62F7\u8D1D\u5B9E\u4F8B\u5C5E\u6027
      }
    }
  }

  for (const mixin of mixins) {
    copyProperties(Mix, mixin); // \u62F7\u8D1D\u9759\u6001\u5C5E\u6027
    copyProperties(Mix.prototype, mixin.prototype); // \u62F7\u8D1D\u539F\u578B\u5C5E\u6027
  }

  return Mix;
}

function copyProperties(target, source) {
  for (const key of Reflect.ownKeys(source)) {
    if ( key !== 'constructor'
      && key !== 'prototype'
      && key !== 'name'
    ) {
      const desc = Object.getOwnPropertyDescriptor(source, key);
      Object.defineProperty(target, key, desc);
    }
  }
}

class DistributedEdit extends mix(Loggable, Serializable) {
  // ...
}
`,paraId:84,tocIndex:23},{value:"\u7C7B\u548C\u6A21\u5757\u7684\u5185\u90E8\uFF0C\u9ED8\u8BA4\u5C31\u662F\u4E25\u683C\u6A21\u5F0F\uFF0C\u6240\u4EE5\u4E0D\u9700\u8981\u4F7F\u7528",paraId:85,tocIndex:25},{value:"use strict",paraId:85,tocIndex:25},{value:"\u6307\u5B9A\u8FD0\u884C\u6A21\u5F0F\u3002",paraId:85,tocIndex:25},{value:"\u7C7B\u4E0D\u5B58\u5728\u53D8\u91CF\u63D0\u5347\u3002",paraId:86,tocIndex:26},{value:"\u51FD\u6570\u7684\u8BB8\u591A\u7279\u6027\u90FD\u88AB",paraId:87,tocIndex:27},{value:"Class",paraId:87,tocIndex:27},{value:"\u7EE7\u627F\u3002",paraId:87,tocIndex:27},{value:"name",paraId:87,tocIndex:27},{value:"\u5C5E\u6027\u603B\u662F\u8FD4\u56DE\u7D27\u8DDF\u5728",paraId:87,tocIndex:27},{value:"Class",paraId:87,tocIndex:27},{value:"\u5173\u952E\u5B57\u540E\u9762\u7684\u7C7B\u540D\u3002",paraId:87,tocIndex:27},{value:`class Point {}
Point.name // "Point"
`,paraId:88,tocIndex:27},{value:`class Foo {
  constructor(...args) {
    this.args = args;
  }
  * [Symbol.iterator]() {
    for (let arg of this.args) {
      yield arg;
    }
  }
}

for (let x of new Foo('hello', 'world')) {
  console.log(x);
}
// hello
// world
`,paraId:89,tocIndex:28},{value:"\u7C7B\u7684\u65B9\u6CD5\u5185\u90E8\u5982\u679C\u542B\u6709",paraId:90,tocIndex:29},{value:"this",paraId:90,tocIndex:29},{value:"\uFF0C\u5B83\u9ED8\u8BA4\u6307\u5411",paraId:90,tocIndex:29},{value:"\u7C7B\u7684\u5B9E\u4F8B",paraId:90,tocIndex:29},{value:"\u3002",paraId:90,tocIndex:29},{value:`class Obj {
  constructor() {
    this.getThis = () => this;
  }
}

const myObj = new Obj();
myObj.getThis() === myObj // true
`,paraId:91,tocIndex:29}];n.d(a,["texts",0,e])})}]);
