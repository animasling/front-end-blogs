"use strict";(self.webpackChunkanima=self.webpackChunkanima||[]).push([[4643],{74866:(function(d,e,a){a.r(e);const n=[{value:`<button v-on:click="handleSomething">\u70B9\u51FB</button>
`,paraId:0,tocIndex:0},{value:"\u7B80\u5199\u4E3A\uFF1A",paraId:1,tocIndex:0},{value:"@click=\u201ChandleSomething\u201D ",paraId:1,tocIndex:0},{value:"\u7ED1\u5B9A\u7684\u4E8B\u4EF6\u653E\u5728 ",paraId:1,tocIndex:0},{value:"methods",paraId:1,tocIndex:0},{value:" \u5BF9\u8C61\u91CC\u9762(\u5904\u7406\u5728\u4E8B\u4EF6\u7ED1\u5B9A\u7528\uFF0C\u4E5F\u53EF\u4EE5\u5728\u8868\u8FBE\u5F0F\u91CC\u7528\uFF0C\u53EA\u8981\u9875\u9762\u6E32\u67D3\u5B8C\u6210\uFF0C\u5C31\u4F1A\u91CD\u65B0\u8BA1\u7B97)",paraId:1,tocIndex:0},{value:"\u83B7\u53D6\u539F\u751F\u4E8B\u4EF6 ",paraId:1,tocIndex:0},{value:"$event",paraId:1,tocIndex:0},{value:`<button @click="handleBtnClick(2, $event)">button</button>
`,paraId:2,tocIndex:0},{value:"\u8C03\u7528\u591A\u4E2A\u51FD\u6570",paraId:3,tocIndex:0},{value:`<button @click="handleBtnClick()\uFF0C handleBtnClick2()">button</button>
`,paraId:4,tocIndex:0},{value:"\u52A8\u6001\u4E8B\u4EF6\u540D ",paraId:5,tocIndex:0},{value:"@[event]=\u201ChandleSomething\u201D",paraId:5,tocIndex:0},{value:"computed",paraId:5,tocIndex:0},{value:" \u548C",paraId:5,tocIndex:0},{value:"method",paraId:5,tocIndex:0},{value:"\u90FD\u80FD\u5B9E\u73B0\u7684\u529F\u80FD\uFF0C\u5EFA\u8BAE\u4F7F\u7528 ",paraId:5,tocIndex:0},{value:"computed",paraId:5,tocIndex:0},{value:"\uFF0C\u56E0\u4E3A\u6709\u7F13\u5B58\u3002",paraId:5,tocIndex:0},{value:"computed",paraId:5,tocIndex:0},{value:" \u548C ",paraId:5,tocIndex:0},{value:"watcher",paraId:5,tocIndex:0},{value:" \u90FD\u80FD\u5B9E\u73B0\u7684\u529F\u80FD\uFF0C\u5EFA\u8BAE\u4F7F\u7528",paraId:5,tocIndex:0},{value:"computed",paraId:5,tocIndex:0},{value:"\uFF0C\u56E0\u4E3A\u66F4\u52A0\u7B80\u6D01\u3002",paraId:5,tocIndex:0},{value:"\u4FEE\u9970\u7B26:",paraId:5,tocIndex:0},{value:`// \u4E8B\u4EF6\u4FEE\u9970\u7B26
@click.stop =\u201ChandleBtnClick\u201D  // \u7981\u6B62\u5192\u6CE1
@click.self=\u201ChandleDivClick\u201D // \u70B9\u51FB\u81EA\u5DF1\u89E6\u53D1\u51FD\u6570
@click.prevent=\u201C\u201DhandleDivClick\u201D // \u963B\u6B62\u9ED8\u8BA4\u884C\u4E3A
@click.capture=\u201ChandleDivClick\u201D // \u4E8B\u4EF6\u6355\u83B7\u7684\u65F6\u5019\u89E6\u53D1
@click.once=\u201C\u201DhandleDivClick\u201D // \u4E8B\u4EF6\u53EA\u6267\u884C\u4E00\u6B21
@scroll.passive=\u201ChandleDivClick\u201D  // \u9ED8\u8BA4\u884C\u4E3A\u5C06\u4F1A\u7ACB\u5373\u89E6\u53D1\u63D0\u5347\u6EDA\u52A8\u6027\u80FD

// \u6309\u952E\u4FEE\u9970\u7B26
@keydown.enter =\u201ChandleDivClick\u201D // \u6309enter\u952E\u7684\u65F6\u5019\u6267\u884C\u56DE\u8C03
@keydown.tab // \u5236\u8868\u952E
@keydown.delete // \u5220\u9664\uFF0C\u9000\u683C\u952E
@keydown.esc // \u8FD4\u56DE
@keydown.space // \u7A7A\u683C
@keydown.up // \u4E0A
@keydown.down // \u4E0B
@keydown.left // \u5DE6
@keydown.right // \u53F3
@keydown.ctrl // ctrl \u952E
@keydown.alt // alt \u952E
@keydown.shift // shift \u952E
@keydown.meta // meta \u952E

// \u9F20\u6807\u4FEE\u9970\u7B26
@click.left
@click.right
@click.middle \u6EDA\u8F6E

// \u7CBE\u786E\u4FEE\u9970\u7B26
@click.ctrl.exact  // \u6709\u4E14\u53EA\u6709\u540C\u65F6\u6309\u4F4Fctrl\u70B9\u51FB\u624D\u6267\u884C\u56DE\u8C03

v-model.lazy  // \u5931\u53BB\u7126\u70B9\u540E\u66F4\u65B0
v-model.number // \u5C06\u5185\u5BB9\u8F6C\u6362\u6210number\u540E\u518D\u5B58\u50A8
v-model.trim // \u53BB\u9664\u524D\u540E\u7A7A\u683C\u540E\u518D\u5B58\u50A8
`,paraId:6,tocIndex:0},{value:"\u5B50\u7EC4\u4EF6\u6539\u53D8\u7236\u7EC4\u4EF6\u7684\u503C\uFF0C\u901A\u8FC7",paraId:7,tocIndex:0},{value:"props",paraId:7,tocIndex:0},{value:"\u4F20\u9012\u6570\u636E\uFF0C\u901A\u8FC7",paraId:7,tocIndex:0},{value:"$emit",paraId:7,tocIndex:0},{value:"\u89E6\u53D1\u4E8B\u4EF6\uFF0C\u7236\u7EC4\u4EF6\u76D1\u542C\u4E8B\u4EF6\uFF0C\u6539\u53D8\u6570\u636E\u3002",paraId:7,tocIndex:0},{value:`const app = vue.createApp({
  data() {
    return {
      message: 'hello world',
    };
  },
  methods: {
    handleChangeMessage(params) {
      this.message = params;
    },
  },
  template: \`<Counter @changeMessage="handleChangeMessage" :message="message" />\`,
});

app.component('Counter', {
  props: ['message'],
  methods: {
    handleClick() {
      this.$emit('changeMessage', 'hello vue');
    },
  },
  template: \`<button @click="handleClick">\u66F4\u6539\u6D88\u606F\u4E3A{{message}}</button>\`,
});
`,paraId:8,tocIndex:0},{value:"vue",paraId:9,tocIndex:1},{value:"\u53CC\u5411\u7ED1\u5B9A\u662F\u4E00\u4E2A\u6307\u4EE4",paraId:9,tocIndex:1},{value:"v-model",paraId:9,tocIndex:1},{value:"\uFF0C\u5B83\u672C\u8D28\u4E0A\u662F\u8BED\u6CD5\u7CD6\uFF0C\u5B83\u80CC\u540E\u505A\u4E86\u4E24\u4EF6\u4E8B\uFF1A",paraId:9,tocIndex:1},{value:"v-bind",paraId:10,tocIndex:1},{value:"\u7ED1\u5B9A",paraId:10,tocIndex:1},{value:"value",paraId:10,tocIndex:1},{value:"\u5C5E\u6027",paraId:10,tocIndex:1},{value:"v-on",paraId:10,tocIndex:1},{value:"\u76D1\u542C",paraId:10,tocIndex:1},{value:"input",paraId:10,tocIndex:1},{value:"\u4E8B\u4EF6\uFF0C\u66F4\u65B0",paraId:10,tocIndex:1},{value:"value",paraId:10,tocIndex:1},{value:"\u7684\u503C",paraId:10,tocIndex:1},{value:"\u5373\u7ED1\u5B9A\u4E00\u4E2A\u54CD\u5E94\u5F0F\u6570\u636E\u5230\u89C6\u56FE\uFF0C\u540C\u65F6\u89C6\u56FE\u4E2D\u53D8\u5316\u80FD\u6539\u53D8\u8BE5\u503C\u3002",paraId:11,tocIndex:1},{value:`// v-model
<input v-model="message">
// \u7B49\u4EF7\u4E8E
<input :value="message" @input="message = $event.target.value">
`,paraId:12,tocIndex:1},{value:"\u901A\u8FC7",paraId:13,tocIndex:1},{value:"Object.defineProperty",paraId:13,tocIndex:1},{value:"\u52AB\u6301",paraId:13,tocIndex:1},{value:"data",paraId:13,tocIndex:1},{value:"\u4E2D\u7684\u5C5E\u6027\uFF0C\u5728\u5C5E\u6027\u88AB\u8BBF\u95EE\u548C\u4FEE\u6539\u65F6\u901A\u77E5\u89C6\u56FE\u66F4\u65B0\u3002",paraId:13,tocIndex:1},{value:"\u53EF\u4EE5\u51CF\u5C11\u5927\u91CF\u7E41\u7410\u7684\u4E8B\u4EF6\u5904\u7406\u4EE3\u7801\uFF0C\u63D0\u9AD8\u5F00\u53D1\u6548\u7387\u3002",paraId:14,tocIndex:1},{value:"\u53EF\u4EE5\u5E94\u7528\u4E8E",paraId:15,tocIndex:1},{value:"input",paraId:15,tocIndex:1},{value:"\u3001",paraId:15,tocIndex:1},{value:"checkbox",paraId:15,tocIndex:1},{value:"\u3001",paraId:15,tocIndex:1},{value:"radio",paraId:15,tocIndex:1},{value:"\u3001",paraId:15,tocIndex:1},{value:"select",paraId:15,tocIndex:1},{value:"\u3001",paraId:15,tocIndex:1},{value:"textarea",paraId:15,tocIndex:1},{value:"\u7B49\u8868\u5355\u5143\u7D20\u4E0A\uFF0C\u4E5F\u53EF\u4EE5\u7528\u4E8E\u81EA\u5B9A\u4E49\u7EC4\u4EF6\u4E0A\u3002",paraId:15,tocIndex:1},{value:"input",paraId:16,tocIndex:1},{value:" \u4E2D\u53EF\u4EE5\u4F7F\u7528 ",paraId:16,tocIndex:1},{value:"v-model",paraId:16,tocIndex:1},{value:" \u7ED1\u5B9A\u8F93\u5165\u6846\u7684\u503C\u3002",paraId:16,tocIndex:1},{value:"checkbox",paraId:16,tocIndex:1},{value:" \u4E2D\u53EF\u4EE5\u4F7F\u7528 ",paraId:16,tocIndex:1},{value:"true-value ",paraId:16,tocIndex:1},{value:"\u548C ",paraId:16,tocIndex:1},{value:"false-value ",paraId:16,tocIndex:1},{value:"\u5C5E\u6027\u6765\u6307\u5B9A\u9009\u4E2D\u65F6\u7684\u503C\u548C\u672A\u9009\u4E2D\u65F6\u7684\u503C\u3002",paraId:16,tocIndex:1},{value:"radio",paraId:16,tocIndex:1},{value:" \u4E2D\u53EF\u4EE5\u4F7F\u7528 ",paraId:16,tocIndex:1},{value:"value",paraId:16,tocIndex:1},{value:" \u5C5E\u6027\u6765\u6307\u5B9A\u9009\u4E2D\u7684\u503C\u3002",paraId:16,tocIndex:1},{value:"select",paraId:16,tocIndex:1},{value:" \u4E2D\u53EF\u4EE5\u4F7F\u7528 ",paraId:16,tocIndex:1},{value:"v-model ",paraId:16,tocIndex:1},{value:"\u7ED1\u5B9A\u9009\u4E2D\u7684\u503C\uFF0C\u4E5F\u53EF\u4EE5\u4F7F\u7528 ",paraId:16,tocIndex:1},{value:"multiple",paraId:16,tocIndex:1},{value:" \u5C5E\u6027\u6765\u652F\u6301\u591A\u9009\u3002",paraId:16,tocIndex:1},{value:`<input type="checkbox" v-model="message" true-value="yes" false-value="no" />
<input type="radio" value="java" v-model="language" />
<select v-model="message" multiple>
  <option v-for="(item, index) in list" :value="item.value" :key="index">{{item.text}}</option>
</select>
`,paraId:17,tocIndex:1},{value:"\u7528\u5728\u81EA\u5B9A\u4E49\u7EC4\u4EF6\u4E2D\u7B80\u5316\u4E8B\u4EF6\uFF1A\uFF08",paraId:18,tocIndex:1},{value:"vue3",paraId:18,tocIndex:1},{value:"\uFF09",paraId:18,tocIndex:1},{value:`const app = Vue.createApp({
  template: \`<counter v-model="count" />\`
})

app.component('counter', {
  props: ['modelValue'],
  methods: {
    handleClick() {
      this.$emit('update:modelValue', this.modelValue + 1)
    }
  },
  template: \`
    <div @click="handleClick"></div>
})
`,paraId:19,tocIndex:1},{value:"\u5982\u679C\u8981\u4F20\u9012\u591A\u4E2A\u4E8B\u4EF6\u503C\uFF0C\u5219\u9700\u8981\u66F4\u6539\u4E8B\u4EF6\u540D\u79F0\u6216\u662F\u5C5E\u6027\uFF0C\u53EF\u4EE5\u5982\u4E0B\u5199\uFF1A",paraId:20,tocIndex:1},{value:`const app = Vue.createApp({
  template: \`<counter v-model:count="count" />\`
})

app.component('counter', {
  props: ['count'],
  methods: {
    handleClick() {
      this.$emit('update:count', this.count + 1)
    }
  },
  template: \`
    <div @click="handleClick"></div>
})
`,paraId:21,tocIndex:1},{value:"\u53EF\u4EE5\u4F7F\u7528\u4FEE\u9970\u7B26\u3002",paraId:22,tocIndex:1},{value:"v-model.lazy",paraId:23,tocIndex:1},{value:" \u5931\u53BB\u7126\u70B9\u540E\u66F4\u65B0",paraId:23,tocIndex:1},{value:"v-model.number",paraId:23,tocIndex:1},{value:" \u5C06\u5185\u5BB9\u8F6C\u6362\u6210 number \u540E\u518D\u5B58\u50A8",paraId:23,tocIndex:1},{value:"v-model.trim",paraId:23,tocIndex:1},{value:" \u53BB\u9664\u524D\u540E\u7A7A\u683C\u540E\u518D\u5B58\u50A8",paraId:23,tocIndex:1},{value:"\u53EF\u4EE5\u81EA\u5DF1\u5B9A\u4E49\u4FEE\u9970\u7B26\uFF0C\u5728",paraId:24,tocIndex:1},{value:"props",paraId:24,tocIndex:1},{value:"\u4E2D\u901A\u8FC7 ",paraId:24,tocIndex:1},{value:"modelModifiers",paraId:24,tocIndex:1},{value:" \u5C5E\u6027\u83B7\u53D6\u3002",paraId:24,tocIndex:1},{value:`const app = Vue.createApp({
  template: \`<counter v-model:uppercase="count" />\`,
});

app.component('counter', {
  props: {
    modelValue: String,
    modelModifiers: {
      default: () => ({}),
    },
  },
  methods: {
    handleClick() {
      let newValue = this.modelValue + 'b';
      if (this.modelModifiers.uppercase) {
        newValue = newValue.toUpperCase();
      }
      this.$emit('update:modelValue', newValue);
    },
  },
  template: \`
    <div @click="handleClick"></div>
    \`,
});
`,paraId:25,tocIndex:1},{value:"\u5728",paraId:26,tocIndex:1},{value:"vue3",paraId:26,tocIndex:1},{value:" \u4E2D",paraId:26,tocIndex:1},{value:"v-model",paraId:26,tocIndex:1},{value:" \u7C7B\u4F3C\u4E8E ",paraId:26,tocIndex:1},{value:"sync",paraId:26,tocIndex:1},{value:" \u4FEE\u9970\u7B26\u3002",paraId:26,tocIndex:1},{value:"v-model",paraId:27,tocIndex:1},{value:"\u7F16\u8BD1\u540E\uFF1A",paraId:27,tocIndex:1},{value:"text",paraId:28,tocIndex:1},{value:"\uFF0C",paraId:28,tocIndex:1},{value:"textarea",paraId:28,tocIndex:1},{value:" \u4F1A\u5C55\u5F00\u4E3A ",paraId:28,tocIndex:1},{value:"value",paraId:28,tocIndex:1},{value:" \u548C ",paraId:28,tocIndex:1},{value:"input",paraId:28,tocIndex:1},{value:" \u4E8B\u4EF6\u3002",paraId:28,tocIndex:1},{value:"checkbox",paraId:28,tocIndex:1},{value:" \u548C ",paraId:28,tocIndex:1},{value:"radio",paraId:28,tocIndex:1},{value:" \u4F1A\u5C55\u5F00\u4E3A ",paraId:28,tocIndex:1},{value:"checked",paraId:28,tocIndex:1},{value:" \u548C ",paraId:28,tocIndex:1},{value:"change",paraId:28,tocIndex:1},{value:" \u4E8B\u4EF6\u3002",paraId:28,tocIndex:1},{value:"select",paraId:28,tocIndex:1},{value:" \u4F1A\u5C55\u5F00\u4E3A ",paraId:28,tocIndex:1},{value:"value",paraId:28,tocIndex:1},{value:" \u548C ",paraId:28,tocIndex:1},{value:"change",paraId:28,tocIndex:1},{value:" \u4E8B\u4EF6\u3002",paraId:28,tocIndex:1},{value:"\u903B\u8F91\u7684\u6269\u5C55\u6709\uFF1A",paraId:29,tocIndex:2},{value:"mixins",paraId:29,tocIndex:2},{value:"\uFF0C",paraId:29,tocIndex:2},{value:"extends",paraId:29,tocIndex:2},{value:"\uFF0C",paraId:29,tocIndex:2},{value:"composition api",paraId:29,tocIndex:2},{value:";",paraId:29,tocIndex:2},{value:"\u5185\u5BB9\u7684\u6269\u5C55\u6709\uFF1A",paraId:30,tocIndex:2},{value:"slots",paraId:30,tocIndex:2},{value:"\u3002",paraId:30,tocIndex:2},{value:"\u53EF\u4EE5\u5BF9\u4E00\u4E9B\u903B\u8F91\u8FDB\u884C\u5C01\u88C5\u590D\u7528\uFF0C",paraId:31,tocIndex:3},{value:"mixins",paraId:31,tocIndex:3},{value:"\u4E2D\u7684\u6570\u636E\u548C\u65B9\u6CD5\u4F1A\u5408\u5E76\u5230\u7EC4\u4EF6\u4E2D\u3002",paraId:31,tocIndex:3},{value:"\u5982\u679C\u6709\u540C\u540D\u6570\u636E\u6216\u65B9\u6CD5\uFF0C\u4F1A\u4EE5\u7EC4\u4EF6\u4E2D\u7684\u4E3A\u51C6\u3002",paraId:32,tocIndex:3},{value:"\u5982\u679C\u6709\u751F\u547D\u5468\u671F\u65B9\u6CD5\uFF0C2 \u4E2A\u90FD\u4F1A\u6267\u884C\uFF0C\u5E76\u4E14\u5148\u6267\u884C",paraId:32,tocIndex:3},{value:"mixins",paraId:32,tocIndex:3},{value:"\u4E2D\u7684\uFF0C\u518D\u6267\u884C\u7EC4\u4EF6\u4E2D\u7684\u3002",paraId:32,tocIndex:3},{value:"\u53EF\u4EE5\u6DF7\u5165\u591A\u4E2A",paraId:32,tocIndex:3},{value:"mixins",paraId:32,tocIndex:3},{value:"\uFF0C",paraId:32,tocIndex:3},{value:`// \u5C40\u90E8mixin,\u9700\u8981\u5728\u7EC4\u4EF6\u4E2D\u6CE8\u5165
const myMixin = {
  created() {
    this.hello()
  },
  methods: {
    hello() {
      console.log('hello from mixin!')
    }
  }
}

const app = Vue.createApp({
  mixins: [myMixin],
  created() {
    console.log('hello from component!')
  },
  template: '<div></div'
})

// \u5168\u5C40mixin
app.mixin({
  number: 2,
  created() {
    console.log('hello from global mixin!')
  }
}
})

const vm = app.mount('#app') // => "hello from mixin!" "hello from component!"
console.log(vm.$options.number) // => 2
`,paraId:33,tocIndex:3},{value:"\u81EA\u5B9A\u4E49\u5C5E\u6027\u53EF\u4EE5\u901A\u8FC7 ",paraId:34,tocIndex:3},{value:"this.$options[\u5C5E\u6027]",paraId:34,tocIndex:3},{value:"\u6765\u83B7\u53D6\u3002",paraId:34,tocIndex:3},{value:"\u5982\u679C\u60F3",paraId:35,tocIndex:3},{value:"mixin",paraId:35,tocIndex:3},{value:"\u81EA\u5B9A\u4E49\u5C5E\u6027\u7684\u4F18\u5148\u7EA7\u9AD8\u4E8E\u7EC4\u4EF6\u81EA\u5B9A\u4E49\u7684\u5C5E\u6027\uFF0C\u53EF\u4EE5\u7528\u4EE5\u4E0B\u65B9\u5F0F\u8BBE\u7F6E\u3002",paraId:35,tocIndex:3},{value:`const myMixin = {
  number: 1,
};

const app = Vue.createApp({
  mixins: [myMixin],
  number: 2,
  created() {
    console.log('hello from component!');
  },
});

app.config.optionMergeStrategies.number = (mixinValue, componentValue) =>
  mixinValue || componentValue;
const vm = app.mount('#app'); // => "hello from mixin!" "hello from component!"
console.log(vm.$options.number); // => 1
`,paraId:36,tocIndex:3},{value:"\u7528\u4E8E",paraId:37,tocIndex:4},{value:"vue",paraId:37,tocIndex:4},{value:" \u7EC4\u4EF6\u5185\u5BB9\u7684\u5206\u53D1\uFF0C\u6216\u662F\u7EC4\u4EF6\u7684\u6269\u5C55\u3002",paraId:37,tocIndex:4},{value:"Slot",paraId:37,tocIndex:4},{value:" \u4E4B\u95F4\u53EF\u4EE5\u8BBE\u7F6E\u9ED8\u8BA4\u503C\u3002",paraId:37,tocIndex:4},{value:"\u63D0\u4F9B\u5185\u5BB9\u7684\u662F\u7236\u7EC4\u4EF6\uFF0C\u4F7F\u7528\u5185\u5BB9\u7684\u662F\u5B50\u7EC4\u4EF6\u3002",paraId:38,tocIndex:4},{value:"\u4F7F\u7528 ",paraId:39,tocIndex:5},{value:'v-slot:name="xxx" ',paraId:39,tocIndex:5},{value:"\u53EF\u4EE5\u8BBE\u7F6E\u63D2\u69FD\u7684\u540D\u79F0(\u7B80\u5199\u4E3A\uFF1A ",paraId:39,tocIndex:5},{value:"#name",paraId:39,tocIndex:5},{value:")\uFF0C\u5728\u5B50\u7EC4\u4EF6\u4E2D\u4F7F\u7528",paraId:39,tocIndex:5},{value:'<slot name="xxx"></slot>',paraId:39,tocIndex:5},{value:"\u6765\u6307\u5B9A\u63D2\u69FD\u7684\u5185\u5BB9\u3002",paraId:39,tocIndex:5},{value:`const app = Vue.createApp({
  template: \`
    <component>
      <template #header>
        <h1>Here might be a page title</h1>
      </template>

      <p>A paragraph for the main content.</p>
      <p>And another one.</p>

      <template #footer>
        <p>Here's some contact info</p>
      </template>
    </component>
  \`,
});

app.component('component', {
  template: \`
    <div>
      <header>
        <slot name="header"></slot>
      </header>
      <main>
        <slot></slot>
      </main>
      <footer>
        <slot name="footer"></slot>
      </footer>
    </div>
  \`,
});

const vm = app.mount('#app');
`,paraId:40,tocIndex:5},{value:"\u53EF\u4EE5\u901A\u8FC7",paraId:41,tocIndex:6},{value:'v-slot="slotProps"',paraId:41,tocIndex:6},{value:" \u6765\u83B7\u53D6\u63D2\u69FD\u4F20\u8FC7\u6765\u7684\u503C\u3002",paraId:41,tocIndex:6},{value:"Slot",paraId:42,tocIndex:6},{value:" \u4E2D\u6570\u636E\u4F5C\u7528\u57DF\u7684\u95EE\u9898\uFF1A",paraId:42,tocIndex:6},{value:"\u7236\u6A21\u7248\u91CC\u8C03\u7528\u7684\u6570\u636E\u5C5E\u6027\uFF0C\u4F7F\u7528\u7684\u90FD\u662F\u7236\u6A21\u677F\u91CC\u7684\u6570\u636E\u3002",paraId:43,tocIndex:6},{value:"\u5B50\u6A21\u7248\u91CC\u8C03\u7528\u7684\u6570\u636E\u5C5E\u6027\uFF0C\u4F7F\u7528\u7684\u90FD\u662F\u5B50\u6A21\u677F\u91CC\u7684\u6570\u636E\u3002",paraId:43,tocIndex:6},{value:`const app = Vue.createApp({
  template: \`
  <list v-slot="slotProps">
    <div>{{ slotProps.item }}</div>
  </list>
  \`,
});

app.component('list', {
  data() {
    return {
      items: [1, 2, 3],
    };
  },
  template: \`
    <div>
      <slot v-for="item in items" :item="item" />
    </div>
  \`,
});
`,paraId:44,tocIndex:6},{value:"\u4E0D\u592A\u5E38\u7528\u3002",paraId:45,tocIndex:7},{value:`const myMixin = {
  created() {
    this.hello();
  },
  methods: {
    hello() {
      console.log('hello from mixin!');
    },
  },
};

const Component = Vue.extend({
  extends: myMixin,
});

const component = new Component(); // => "hello from mixin!"
`,paraId:46,tocIndex:7},{value:"\u56E0\u4E3A\u901A\u8FC7\u4EE5\u4E0A\u7684\u65B9\u5F0F\u6DF7\u5165\u7684\u6570\u636E\u548C\u65B9\u6CD5\u4E0D\u80FD\u660E\u786E\u5224\u65AD\u6765\u6E90\u4E14\u4E0E\u5F53\u524D\u7EC4\u4EF6\u5185\u53D8\u91CF\u53EF\u80FD\u4EA7\u751F\u547D\u540D\u51B2\u7A81\u3002\u6240\u4EE5",paraId:47,tocIndex:8},{value:"vue3",paraId:47,tocIndex:8},{value:" \u63D0\u4F9B\u4E86",paraId:47,tocIndex:8},{value:"composition api",paraId:47,tocIndex:8},{value:" \u6765\u89E3\u51B3\u8FD9\u4E9B\u95EE\u9898\u3002",paraId:47,tocIndex:8},{value:"\u5229\u7528\u72EC\u7ACB\u51FA\u6765\u7684\u54CD\u5E94\u5F0F\u6A21\u5757\u53EF\u4EE5\u5F88\u65B9\u4FBF\u7684\u7F16\u5199\u72EC\u7ACB\u903B\u8F91\u5E76\u63D0\u4F9B\u54CD\u5E94\u5F0F\u7684\u6570\u636E\uFF0C\u7136\u540E\u5728",paraId:48,tocIndex:8},{value:"setup",paraId:48,tocIndex:8},{value:"\u9009\u9879\u4E2D\u7EC4\u5408\u4F7F\u7528\uFF0C\u589E\u5F3A\u4EE3\u7801\u7684\u53EF\u8BFB\u6027\u548C\u7EF4\u62A4\u6027\u3002",paraId:48,tocIndex:8},{value:"ref",paraId:49,tocIndex:8},{value:"\uFF0C",paraId:49,tocIndex:8},{value:"reactive",paraId:49,tocIndex:8},{value:"\u54CD\u5E94\u5F0F\u7684\u5F15\u7528\u3002",paraId:49,tocIndex:8},{value:"\u539F\u7406\uFF1A \u901A\u8FC7",paraId:50,tocIndex:8},{value:"proxy",paraId:50,tocIndex:8},{value:" \u5BF9\u6570\u636E\u8FDB\u884C\u5C01\u88C5\uFF0C\u5F53\u6570\u636E\u53D8\u5316\u65F6\uFF0C\u89E6\u53D1\u6A21\u677F\u7B49\u5185\u5BB9\u7684\u66F4\u65B0\u3002",paraId:50,tocIndex:8},{value:`// \u903B\u8F911
import { ref } from 'vue';
function useCounter() {
  // proxy(0)
  const count = ref(0);
  function increment() {
    count.value++;
  }
  return {
    count,
    increment,
  };
}

// \u903B\u8F912
import { reactive } from 'vue';
function useUser() {
  // proxy({ name: 'John Doe' })
  const user = reactive({ name: 'John Doe' });
  function fetchUser() {
    // ...
  }
  return {
    user,
    fetchUser,
  };
}

const app = Vue.createApp({
  setup() {
    const { count, increment } = useCounter();
    const { user, fetchUser } = useUser();

    return {
      count,
      increment,
      user,
      fetchUser,
    };
  },
});
`,paraId:51,tocIndex:8},{value:"\u53EF\u4EE5\u5728",paraId:52,tocIndex:8},{value:"setup",paraId:52,tocIndex:8},{value:"\u4E2D\u901A\u8FC7",paraId:52,tocIndex:8},{value:"context",paraId:52,tocIndex:8},{value:" \u53C2\u6570\uFF0C\u83B7\u53D6\u5230",paraId:52,tocIndex:8},{value:"attrs",paraId:52,tocIndex:8},{value:"\uFF0C",paraId:52,tocIndex:8},{value:"slots",paraId:52,tocIndex:8},{value:"\uFF0C",paraId:52,tocIndex:8},{value:"emit",paraId:52,tocIndex:8},{value:"\u7B49\u53C2\u6570\u3002",paraId:52,tocIndex:8},{value:`const app = Vue.createApp({
  methods: {
    handleClick() {
      console.log('click');
    },
  },
  template: \`<child @handleClickMe="handleClick" />\`,
});

app.component('child', {
  template: \`<div @click="handleClick">click me</div>\`,
  setup(props, { attrs, slots, emit }) {
    console.log(attrs); // { class: 'foo', style: 'color: red' }
    console.log(slots); // { default: [VNode, VNode] }
    function handleClick() {
      emit('handleClickMe');
    }
    return {
      handleClick,
    };
  },
});
`,paraId:53,tocIndex:8},{value:"\u6570\u636E\u54CD\u5E94\u5F0F",paraId:54,tocIndex:9},{value:"\u662F\u6307\uFF1A\u5F53\u6570\u636E\u53D8\u5316\u65F6\u80FD\u88AB\u68C0\u6D4B\u5230\u5E76\u5BF9\u53D8\u5316\u505A\u51FA\u76F8\u5E94\u3002",paraId:54,tocIndex:9},{value:"vue2",paraId:55,tocIndex:9},{value:"\u7684\u54CD\u5E94\u5F0F\u57FA\u4E8E",paraId:55,tocIndex:9},{value:"Object.defineProperty",paraId:55,tocIndex:9},{value:"\uFF1A",paraId:55,tocIndex:9},{value:"\u5BF9\u8C61\u5219\u91C7\u7528",paraId:56,tocIndex:9},{value:"Object.defineProperty()",paraId:56,tocIndex:9},{value:"\u7684\u65B9\u5F0F\u5B9A\u4E49\u6570\u636E\u62E6\u622A\uFF0C\u5F53\u6570\u636E\u88AB\u8BBF\u95EE\u6216\u53D1\u751F\u53D8\u5316\u65F6\uFF0C\u6211\u4EEC\u611F\u77E5\u5E76\u4F5C\u51FA\u54CD\u5E94\uFF1B",paraId:56,tocIndex:9},{value:"\u5982\u679C\u662F\u6570\u7EC4\u5219\u901A\u8FC7\u8986\u76D6\u6570\u7EC4\u5BF9\u8C61\u539F\u578B\u7684 7 \u4E2A\u53D8\u66F4\u65B9\u6CD5\u3002",paraId:56,tocIndex:9},{value:"\u4E0D\u80FD\u62E6\u622A\u54EA\u4E9B\u65B0\u589E\uFF0C\u5220\u9664\u7684\u5C5E\u6027",paraId:57,tocIndex:9},{value:"\u521D\u59CB\u5316\u65F6\u9700\u8981\u6DF1\u5EA6\u9012\u5F52\u904D\u5386\u5F85\u5904\u7406\u5BF9\u8C61\u624D\u80FD\u5BF9\u5B83\u8FDB\u884C\u5B8C\u5168\u62E6\u622A\uFF0C\u589E\u52A0\u4E86\u521D\u59CB\u5316\u65F6\u95F4\u3002",paraId:57,tocIndex:9},{value:"vue3",paraId:58,tocIndex:9},{value:"\u7684\u54CD\u5E94\u5F0F\u57FA\u4E8E",paraId:58,tocIndex:9},{value:"proxy",paraId:58,tocIndex:9},{value:"\u3002",paraId:58,tocIndex:9},{value:"reactive",paraId:59,tocIndex:9},{value:": \u5185\u90E8\u4F7F\u7528",paraId:59,tocIndex:9},{value:"Proxy",paraId:59,tocIndex:9},{value:"\u4EE3\u7406\u4F20\u5165\u5BF9\u8C61\u5E76\u62E6\u622A\u8BE5\u5BF9\u8C61\u5404\u79CD\u64CD\u4F5C\uFF08",paraId:59,tocIndex:9},{value:"trap",paraId:59,tocIndex:9},{value:"\uFF09\uFF0C\u4ECE\u800C\u5B9E\u73B0\u54CD\u5E94\u5F0F\u3002",paraId:59,tocIndex:9},{value:"ref",paraId:59,tocIndex:9},{value:": \u5185\u90E8\u5C01\u88C5\u4E00\u4E2A",paraId:59,tocIndex:9},{value:"RefImpl",paraId:59,tocIndex:9},{value:"\u7C7B\uFF0C\u5E76\u8BBE\u7F6E\u5B58\u53D6\u5668",paraId:59,tocIndex:9},{value:"get value/set value",paraId:59,tocIndex:9},{value:"\uFF0C\u62E6\u622A\u7528\u6237\u5BF9\u503C\u7684\u8BBF\u95EE\uFF0C\u4ECE\u800C\u5B9E\u73B0\u54CD\u5E94\u5F0F\u3002",paraId:59,tocIndex:9},{value:"\u4E0D\u4EC5\u53EF\u4EE5\u5BF9\u6570\u7EC4\u5B9E\u73B0\u62E6\u622A\uFF0C\u8FD8\u80FD\u5BF9 Map\uFF0CSet \u5B9E\u73B0\u62E6\u622A",paraId:60,tocIndex:9},{value:"Proxy",paraId:61,tocIndex:9},{value:"\u7684\u62E6\u622A\u4E5F\u662F\u61D2\u5904\u7406\u884C\u4E3A\uFF0C\u5982\u679C\u7528\u6237\u6CA1\u6709\u8BBF\u95EE\u5D4C\u5957\u5BF9\u8C61\uFF0C\u90A3\u4E48\u4E5F\u4E0D\u4F1A\u5B9E\u65BD\u62E6\u622A\uFF0C\u8FD9\u5C31\u8BA9\u521D\u59CB\u5316\u7684\u901F\u5EA6\u548C\u5185\u5B58\u5360\u7528\u90FD\u6539\u5584\u4E86\u3002",paraId:61,tocIndex:9},{value:"ref",paraId:62,tocIndex:9},{value:" \u5904\u7406\u57FA\u7840\u7C7B\u578B\u7684\u6570\u636E\uFF0C\u8FD4\u56DE\u54CD\u5E94\u5F0F",paraId:62,tocIndex:9},{value:"ref",paraId:62,tocIndex:9},{value:"\u5BF9\u8C61\u3002",paraId:62,tocIndex:9},{value:`const count = ref(0);
console.log(count.value); // 0
`,paraId:63,tocIndex:9},{value:"reactive",paraId:64,tocIndex:9},{value:" \u5904\u7406\u5BF9\u8C61\u6216\u6570\u7EC4\u7C7B\u578B\u7684\u6570\u636E\uFF0C\u8FD4\u56DE\u54CD\u5E94\u5F0F\u4EE3\u7406\u5BF9\u8C61\u3002",paraId:64,tocIndex:9},{value:`// proxy({ count: 0 })
const state = reactive({ count: 0 });
console.log(state.count); // 0
`,paraId:65,tocIndex:9},{value:"readonly",paraId:66,tocIndex:9},{value:" \u5BF9\u54CD\u5E94\u5F0F\u6570\u636E\u505A\u9650\u5236\uFF0C\u4F7F\u5176\u4E0D\u80FD\u88AB\u4FEE\u6539",paraId:66,tocIndex:9},{value:`const state = reactive({ count: 0 });
const readonlyState = readonly(state);
`,paraId:67,tocIndex:9},{value:"toRefs",paraId:68,tocIndex:9},{value:" \u4F1A\u628A ",paraId:68,tocIndex:9},{value:"proxy({ name: \u2018dell\u2019 }) \u8F6C\u5316\u6210{name: proxy({value: \u2018dell\u2019})}",paraId:68,tocIndex:9},{value:" \u53EF\u4EE5\u7528\u4E8E\u76F4\u63A5\u629B\u51FA\u5BF9\u8C61\u4E2D\u7684\u89E3\u6784\u6570\u636E\u3002",paraId:68,tocIndex:9},{value:`const state = reactive({ name: 'dell', age: 18 });
const { name, age } = toRefs(state);
`,paraId:69,tocIndex:9},{value:"toRef",paraId:70,tocIndex:9},{value:` \u5BF9\u5BF9\u8C61\u89E3\u6784\u7684\u5C5E\u6027\u52A0\u4E00\u4E2A\u9ED8\u8BA4\u503C\uFF0C\u8BE5\u5C5E\u6027\u6709\u4E0D\u5B58\u5728\uFF0C\u8FD9\u6837\u5728\u66F4\u6539\u8FD9\u4E2A\u6570\u636E\u540E\u5C31\u4E0D\u4F1A\u56E0\u4E3A\u4E00\u5F00\u59CB\u6CA1\u6709\u503C\u800C\u66F4\u6539\u4E0D\u6210\u529F\u3002
\u4E00\u822C\u4E0D\u63A8\u8350\u8FD9\u6837\u7528\uFF0C\u6700\u597D\u662F\u4E00\u5F00\u59CB\u8BBE\u7F6E\u5BF9\u8C61\u7684\u65F6\u5019\u5C31\u7ED9\u6539\u503C\u4E00\u4E2A\u9ED8\u8BA4\u503C\u3002\uFF08\u7A7A\u503C\uFF09`,paraId:70,tocIndex:9},{value:`const state = reactive({ name: 'dell' });
const age = toRef(state, 'age', 18);
`,paraId:71,tocIndex:9},{value:"computed",paraId:72,tocIndex:11},{value:"(\u8BA1\u7B97\u5C5E\u6027)\uFF0C\u53EF\u4EE5",paraId:72,tocIndex:11},{value:"\u4ECE\u7EC4\u4EF6\u6570\u636E\u6D3E\u751F\u51FA\u65B0\u6570\u636E",paraId:72,tocIndex:11},{value:"\uFF0C\u5E76\u4E14",paraId:72,tocIndex:11},{value:"computed",paraId:72,tocIndex:11},{value:"\u7684\u503C\u6709\u7F13\u5B58\uFF0C\u53EA\u6709\u5B83\u4F9D\u8D56\u7684\u5C5E\u6027\u503C\u53D1\u751F\u6539\u53D8(\u901A\u8FC7",paraId:72,tocIndex:11},{value:"dirty",paraId:72,tocIndex:11},{value:"\u6765\u6807\u8BC6)\uFF0C\u624D\u4F1A\u91CD\u65B0\u8BA1\u7B97\u65B0\u7684\u503C\u3002\uFF08",paraId:72,tocIndex:11},{value:"methods",paraId:72,tocIndex:11},{value:" \u4E2D\u7684\u51FD\u6570\u6BCF\u6B21\u89E6\u53D1\u90FD\u4F1A\u6267\u884C\uFF09",paraId:72,tocIndex:11},{value:`const newData = computed(() => {
  return this.data + 1;
});
`,paraId:73,tocIndex:11},{value:"\u5E38\u7528\u4E8E\u7B80\u5316\u6A21\u7248\u4E2D\u7684\u590D\u6742\u8868\u8FBE\u5F0F\uFF0C\u4E5F\u53EF\u4EE5\u7528\u4E8E\u6839\u636E\u67D0\u4E9B\u6570\u636E\u8BA1\u7B97\u65B0\u7684\u6570\u636E\u3002",paraId:74,tocIndex:11},{value:"\u4FA6\u542C\u4E00\u4E2A\u6216\u591A\u4E2A\u54CD\u5E94\u5F0F\u6570\u636E\u6E90\uFF0C\u5E76\u5728\u5176\u53D8\u5316\u7684\u65F6\u5019\u6267\u884C\u56DE\u8C03\u51FD\u6570\u3002",paraId:75,tocIndex:12},{value:"\u7B2C\u4E00\u4E2A\u51FD\u6570\u505A\u4F9D\u8D56\u6536\u96C6\uFF0C\u7B2C\u4E8C\u4E2A\u51FD\u6570\u505A\u56DE\u8C03\u3002",paraId:76,tocIndex:12},{value:"\u5177\u5907\u4E00\u5B9A\u7684\u60F0\u6027",paraId:77,tocIndex:12},{value:"lazy",paraId:77,tocIndex:12},{value:"\u3002\uFF08",paraId:77,tocIndex:12},{value:"\u9996\u6B21\u6E32\u67D3\u4E0D\u4F1A\u6267\u884C\uFF0C\u53EA\u6709\u7B49\u503C\u6539\u53D8\u7684\u65F6\u5019\u624D\u4F1A\u6267\u884C",paraId:77,tocIndex:12},{value:"\uFF09",paraId:77,tocIndex:12},{value:"\u53C2\u6570\u53EF\u4EE5\u62FF\u5230\u539F\u59CB\u548C\u5F53\u524D\u503C\u3002",paraId:77,tocIndex:12},{value:"\u53EF\u4EE5\u76D1\u542C\u591A\u4E2A\u6570\u7EC4\u7684\u5185\u5BB9\uFF0C\u7528\u4E00\u4E2A\u76D1\u542C\u5668\u627F\u8F7D\u3002",paraId:77,tocIndex:12},{value:"\u53EF\u4EE5\u901A\u8FC7\u7B2C\u4E09\u4E2A\u53C2\u6570\u5C06",paraId:77,tocIndex:12},{value:"watch",paraId:77,tocIndex:12},{value:"\u53D8\u4E3A\u975E\u60F0\u6027\u7684\u3002(",paraId:77,tocIndex:12},{value:"{ immediate: true }",paraId:77,tocIndex:12},{value:")",paraId:77,tocIndex:12},{value:"\u5982\u679C\u4FA6\u542C\u7684\u503C\u662F\u57FA\u7840\u7C7B\u578B\uFF0C\u7B2C\u4E00\u4E2A\u53C2\u6570\u53EF\u4EE5\u76F4\u63A5\u662F\u4FA6\u542C\u503C\uFF0C\u5982\u679C\u662F\u5BF9\u8C61\u5219\u9700\u8981\u7528\u7BAD\u5934\u51FD\u6570\u8FD4\u56DE\u4FA6\u542C\u503C\u3002",paraId:77,tocIndex:12},{value:"\u53EF\u4EE5\u901A\u8FC7\u8FD4\u56DE\u503C\u53D6\u6D88\u4FA6\u542C\u3002",paraId:77,tocIndex:12},{value:`const app = Vue.createApp({
  setup() {
    const count = ref(0)
    const doubled = computed(() => count.value * 2)

    watch(doubled, (newValue, oldValue) => {
      console.log(\`count doubled is: \${newValue}\`)
    })

    return {
      count,
      doubled
  },
  template: \`
    <div>{{ doubled }}</div>
  \`
})
`,paraId:78,tocIndex:12},{value:"\u5982\u679C\u8981\u76D1\u542C\u591A\u4E2A\u503C\uFF0C\u53EF\u4EE5\u653E\u5728\u6570\u7EC4\u4E2D\u3002",paraId:79,tocIndex:12},{value:"watch(\n  [count, doubled],\n  ([newCount, newDoubled], [oldCount, oldDoubled]) => {\n    console.log(`count changed from ${oldCount} to ${newCount}`);\n    console.log(`doubled changed from ${oldDoubled} to ${newDoubled}`);\n  },\n  { immediate: true },\n);\n",paraId:80,tocIndex:12},{value:"\u5E38\u7528\u4E8E\u5728\u72B6\u6001\u53D8\u5316\u540E\u505A\u4E00\u4E9B\u989D\u5916\u7684",paraId:81,tocIndex:12},{value:"Dom",paraId:81,tocIndex:12},{value:"\u64CD\u4F5C\u6216\u8005\u5F02\u6B65\u64CD\u4F5C\u3002",paraId:81,tocIndex:12},{value:"watchEffect",paraId:82,tocIndex:13},{value:" \u662F ",paraId:82,tocIndex:13},{value:"watch",paraId:82,tocIndex:13},{value:" \u7684\u4E00\u4E2A\u53D8\u4F53\uFF0C\u5B83\u4E0D\u9700\u8981\u624B\u52A8\u4F20\u5165\u4F9D\u8D56\uFF0C\u4F1A",paraId:82,tocIndex:13},{value:"\u81EA\u52A8\u6536\u96C6\u4F9D\u8D56",paraId:82,tocIndex:13},{value:"\uFF0C\u5F53\u4F9D\u8D56\u53D1\u751F\u53D8\u5316\u65F6\uFF0C\u4F1A\u91CD\u65B0\u6267\u884C\u56DE\u8C03\u51FD\u6570\u3002",paraId:82,tocIndex:13},{value:"\u6CA1\u6709\u60F0\u6027\uFF0C\u7ACB\u5373\u6267\u884C\uFF08",paraId:83,tocIndex:13},{value:"\u6E32\u67D3\u5373\u6267\u884C",paraId:83,tocIndex:13},{value:"\uFF09",paraId:83,tocIndex:13},{value:"\u4E0D\u9700\u8981\u4F20\u9012\u4FA6\u542C\u7684\u5185\u5BB9\uFF0C\u81EA\u52A8\u4F1A\u611F\u77E5\u4EE3\u7801\u4F9D\u8D56\uFF0C\u53EA\u8981\u4F20\u9012\u4E00\u4E2A\u56DE\u8C03\u51FD\u6570\uFF08\u68C0\u6D4B\u5230\u5185\u90E8\u6570\u636E\u6709\u53D8\u5316\u7684\u8BDD\u5C31\u91CD\u65B0\u6267\u884C\u3002\uFF09",paraId:83,tocIndex:13},{value:"\u6CA1\u6CD5\u83B7\u53D6\u4E4B\u524D\u7684\u6570\u636E\u7684\u503C\u3002",paraId:83,tocIndex:13},{value:"\u53EF\u4EE5\u901A\u8FC7\u8FD4\u56DE\u503C\u53D6\u6D88\u4FA6\u542C\u3002",paraId:83,tocIndex:13},{value:"watchEffect(fn)",paraId:84,tocIndex:13},{value:" \u76F8\u5F53\u4E8E ",paraId:84,tocIndex:13},{value:"watch(fn,fn,{immediate:true})",paraId:84,tocIndex:13},{value:`const app = Vue.createApp({
  setup() {
    const { reactive, watchEffect } = Vue;
    const state = reactive({ count: 0 });

    const stop = watchEffect(() => {
      console.log(\`count is: \${state.count}\`);
      setTimeout(() => {
        stop();
      }, 5000);
    });

    return {
      state,
    };
  },
  template: \`
    <div>{{ state.count }}</div>
  \`,
});
`,paraId:85,tocIndex:13},{value:"\u5EFA\u8BAE\u6D89\u53CA\u5230\u5F02\u6B65\u8BF7\u6C42\u65F6\u7528\u3002",paraId:86,tocIndex:13},{value:"<keep-alive>",paraId:87,tocIndex:14},{value:" \u662F\u4E00\u4E2A\u62BD\u8C61\u7EC4\u4EF6\uFF0C\u7528\u4E8E\u7F13\u5B58\u4E0D\u6D3B\u52A8\u7684\u7EC4\u4EF6\u5B9E\u4F8B\uFF0C\u800C\u4E0D\u662F\u9500\u6BC1\u5B83\u4EEC\u3002",paraId:87,tocIndex:14},{value:"<keep-alive>",paraId:87,tocIndex:14},{value:" \u4E3B\u8981\u7528\u4E8E\u4FDD\u7559\u7EC4\u4EF6\u72B6\u6001(\u5185\u5B58\u4E2D)\u6216\u907F\u514D\u91CD\u65B0\u6E32\u67D3\u3002",paraId:87,tocIndex:14},{value:"<keep-alive>",paraId:88,tocIndex:14},{value:" \u7684\u5C5E\u6027\uFF1A",paraId:88,tocIndex:14},{value:"include",paraId:89,tocIndex:14},{value:"\uFF1A\u5B57\u7B26\u4E32\u6216\u6B63\u5219\u8868\u8FBE\u5F0F\u3002\u53EA\u6709\u540D\u79F0\u5339\u914D\u7684\u7EC4\u4EF6\u4F1A\u88AB\u7F13\u5B58\u3002",paraId:89,tocIndex:14},{value:"exclude",paraId:89,tocIndex:14},{value:"\uFF1A\u5B57\u7B26\u4E32\u6216\u6B63\u5219\u8868\u8FBE\u5F0F\u3002\u4EFB\u4F55\u540D\u79F0\u5339\u914D\u7684\u7EC4\u4EF6\u90FD\u4E0D\u4F1A\u88AB\u7F13\u5B58\u3002",paraId:89,tocIndex:14},{value:"max",paraId:89,tocIndex:14},{value:"\uFF1A\u6570\u5B57\u3002\u8868\u793A\u6700\u591A\u53EF\u4EE5\u7F13\u5B58\u591A\u5C11\u7EC4\u4EF6\u5B9E\u4F8B\u3002",paraId:89,tocIndex:14},{value:`<keep-alive include="a,b">
  <component :is="view"></component>
</keep-alive>
`,paraId:90,tocIndex:14},{value:"\u5728 vue3 \u4E2D\uFF0C\u7ED3\u5408 vue-router \u4F7F\u7528\u65F6\uFF0C\u9700\u8981\u4F7F\u7528",paraId:91,tocIndex:14},{value:"<router-view>",paraId:91,tocIndex:14},{value:"\u5305\u88F9",paraId:91,tocIndex:14},{value:"<keep-alive>",paraId:91,tocIndex:14},{value:"\u3002",paraId:91,tocIndex:14},{value:`<router-view v-slot="{ Component }">
  <keep-alive>
    <component :is="Component" />
  </keep-alive>
</router-view>
`,paraId:92,tocIndex:14},{value:"\u7F13\u5B58\u540E\u83B7\u53D6\u6570\u636E\u6709 2 \u79CD\u65B9\u5F0F\uFF1A",paraId:93,tocIndex:14},{value:"activated",paraId:94,tocIndex:14},{value:"\uFF1A\u901A\u8FC7",paraId:94,tocIndex:14},{value:"keep-alive",paraId:94,tocIndex:14},{value:"\u7F13\u5B58\u7684\u7EC4\u4EF6\u88AB\u6FC0\u6D3B\u65F6\u8C03\u7528\u3002",paraId:94,tocIndex:14},{value:`activated() {
  this.getData();
}
`,paraId:95,tocIndex:14},{value:"beforeRouteEnter",paraId:96,tocIndex:14},{value:"\uFF1A\u6709",paraId:96,tocIndex:14},{value:"vue-router",paraId:96,tocIndex:14},{value:"\u7684\u9879\u76EE\uFF0C\u6BCF\u6B21\u8FDB\u5165\u8DEF\u7531\u7684\u65F6\u5019\uFF0C\u90FD\u4F1A\u6267\u884C",paraId:96,tocIndex:14},{value:"beforeRouteEnter",paraId:96,tocIndex:14},{value:"\u3002",paraId:96,tocIndex:14},{value:`beforeRouteEnter(to, from, next) {
  next(vm => {
    vm.getData();
  });
}
`,paraId:97,tocIndex:14},{value:"\u539F\u7406\uFF1A ",paraId:98,tocIndex:14},{value:"<keep-alive>",paraId:98,tocIndex:14},{value:"\u5185\u90E8\u5B9A\u4E49\u4E86\u4E00\u4E2A",paraId:98,tocIndex:14},{value:"map",paraId:98,tocIndex:14},{value:"\u6765\u7F13\u5B58\u521B\u5EFA\u8FC7\u7684\u7EC4\u4EF6\u5B9E\u4F8B(\u5BF9\u5E94\u7684",paraId:98,tocIndex:14},{value:"\u865A\u62DFdom",paraId:98,tocIndex:14},{value:")\uFF0C\u5B83\u8FD4\u56DE\u7684\u6E32\u67D3\u51FD\u6570\u5185\u90E8\u4F1A\u67E5\u627E\u5185\u5D4C\u7684",paraId:98,tocIndex:14},{value:"component",paraId:98,tocIndex:14},{value:"\u7EC4\u4EF6\u5BF9\u5E94\u7EC4\u4EF6\u7684",paraId:98,tocIndex:14},{value:"\u865A\u62DFdom",paraId:98,tocIndex:14},{value:"\uFF0C\u5982\u679C\u8BE5\u7EC4\u4EF6\u5728",paraId:98,tocIndex:14},{value:"map",paraId:98,tocIndex:14},{value:"\u4E2D\u5B58\u5728\u5C31\u76F4\u63A5\u8FD4\u56DE\u5B83\u3002\u7531\u4E8E",paraId:98,tocIndex:14},{value:"component",paraId:98,tocIndex:14},{value:"\u7684",paraId:98,tocIndex:14},{value:"is",paraId:98,tocIndex:14},{value:"\u5C5E\u6027\u662F\u4E2A\u54CD\u5E94\u5F0F\u6570\u636E\uFF0C\u56E0\u6B64\u53EA\u8981\u5B83\u53D8\u5316\uFF0C",paraId:98,tocIndex:14},{value:"keep-alive",paraId:98,tocIndex:14},{value:"\u7684",paraId:98,tocIndex:14},{value:"render",paraId:98,tocIndex:14},{value:"\u51FD\u6570\u5C31\u4F1A\u91CD\u65B0\u6267\u884C.",paraId:98,tocIndex:14},{value:`const app = Vue.createApp({
  data() {
    return {
      classString: 'red',
      classObject: {
        red: true,
        yellow: false,
      },
      classArray: ['red', 'yellow'],
    };
  },
  template: \`
    <div :class="classString">
    Hello World
    <child class="green" />
    <div :style="styleObject">xixi</div>
    </div>
  \`,
});

app.component('child', {
  template: \`
    <div :class="$attrs.class">
    Hello World
    </div>
  \`,
});
`,paraId:99,tocIndex:15},{value:"<component>",paraId:100,tocIndex:16},{value:" \u662F\u4E00\u4E2A\u5185\u7F6E\u7684\u7EC4\u4EF6\uFF0C\u7528\u4E8E\u52A8\u6001\u5730\u7ED1\u5B9A\u5230\u5B83\u7684 ",paraId:100,tocIndex:16},{value:"is",paraId:100,tocIndex:16},{value:" \u5C5E\u6027\u4E0A\u6307\u5B9A\u7684\u7EC4\u4EF6\u3002",paraId:100,tocIndex:16},{value:`<component :is="currentComponent"></component>
`,paraId:101,tocIndex:16},{value:"<component>",paraId:102,tocIndex:16},{value:" \u7684 ",paraId:102,tocIndex:16},{value:"is",paraId:102,tocIndex:16},{value:" \u5C5E\u6027\u53EF\u4EE5\u7ED1\u5B9A\u5230\u4EFB\u4F55\u7EC4\u4EF6\u6216 HTML \u5143\u7D20\uFF0C\u5305\u62EC\u5185\u7F6E\u7684 HTML \u5143\u7D20\uFF0C\u5982 ",paraId:102,tocIndex:16},{value:"<div>",paraId:102,tocIndex:16},{value:"\u3001",paraId:102,tocIndex:16},{value:"<span>",paraId:102,tocIndex:16},{value:" \u7B49\u3002",paraId:102,tocIndex:16},{value:"\u81EA\u5B9A\u4E49\u6307\u4EE4\u53EF\u4EE5\u7528\u4E8E\u5904\u7406 ",paraId:103,tocIndex:17},{value:"DOM",paraId:103,tocIndex:17},{value:" \u64CD\u4F5C\u3001\u4E8B\u4EF6\u76D1\u542C\u3001\u52A8\u753B\u7B49\u3002",paraId:103,tocIndex:17},{value:"\u81EA\u5B9A\u4E49\u6307\u4EE4\u5206\u4E3A\u5168\u5C40\u6307\u4EE4\u548C\u5C40\u90E8\u6307\u4EE4\u4E24\u79CD\u3002\u5168\u5C40\u6307\u4EE4\u53EF\u4EE5\u5728\u4EFB\u4F55\u7EC4\u4EF6\u4E2D\u4F7F\u7528\uFF0C\u800C\u5C40\u90E8\u6307\u4EE4\u53EA\u80FD\u5728\u5F53\u524D\u7EC4\u4EF6\u4E2D\u4F7F\u7528\u3002",paraId:104,tocIndex:17},{value:`const directive = {
  focus: {
    mounted(el) {
      el.focus();
    },
  },
};

const app = Vue.createApp({
  directives: directive,
  template: \`
  <>
    <input v-focus />
    <input v-bgRed />
  </>
  \`,
});

app.directive('bgRed', {
  mounted(el) {
    el.style.backgroundColor = 'red';
  },
});

app.mount('#app');
`,paraId:105,tocIndex:17},{value:"\u6307\u4EE4\u4F20\u503C\uFF0C\u6307\u4EE4\u5192\u53F7\u540E\u9762\u7684\u503C\u53EF\u4EE5\u901A\u8FC7 ",paraId:106,tocIndex:17},{value:"binding.arg",paraId:106,tocIndex:17},{value:" \u83B7\u53D6\uFF0C",paraId:106,tocIndex:17},{value:"binding.value",paraId:106,tocIndex:17},{value:" \u83B7\u53D6\u6307\u4EE4\u7684\u503C\u3002",paraId:106,tocIndex:17},{value:`const app = Vue.createApp({
  template: \`
  <>
    <div v-pos:top="100" />
  </>
  \`,
});

app.directive('pos', (el, binding) => {
  el.style[binding.arg] = binding.value + 'px';
});

app.mount('#app');
`,paraId:107,tocIndex:17},{value:"<teleport>",paraId:108,tocIndex:18},{value:" \u7684\u57FA\u672C\u7528\u6CD5\u662F\u5C06\u5B50\u7EC4\u4EF6\u6E32\u67D3\u5230 DOM \u6811\u4E2D\u7684\u53E6\u4E00\u4E2A\u4F4D\u7F6E\uFF0C\u4F8B\u5982\u5C06\u6A21\u6001\u6846\u6E32\u67D3\u5230 ",paraId:108,tocIndex:18},{value:"body",paraId:108,tocIndex:18},{value:" \u5143\u7D20\u4E2D\u3002",paraId:108,tocIndex:18},{value:`<teleport to="body">
  <div class="modal">
    <p>This is a modal</p>
  </div>
</teleport>
`,paraId:109,tocIndex:18},{value:"\u63D2\u4EF6\u53EF\u4EE5\u7528\u4E8E\u6DFB\u52A0\u5168\u5C40\u65B9\u6CD5\u3001\u5C5E\u6027\u3001\u6307\u4EE4\u3001\u8FC7\u6EE4\u5668\u7B49\u3002",paraId:110,tocIndex:19},{value:"\u5FC5\u987B\u5B9A\u4E49",paraId:111,tocIndex:19},{value:"install",paraId:111,tocIndex:19},{value:"\u65B9\u6CD5\uFF0C\u7B2C\u4E00\u4E2A\u5C5E\u6027\u662F",paraId:111,tocIndex:19},{value:"vue",paraId:111,tocIndex:19},{value:"\u5B9E\u4F8B\u3002",paraId:111,tocIndex:19},{value:`const plugin = {
  install(app, options) {
    app.config.globalProperties.$myMethod = function () {
      console.log('This is a global method');
    };
  },
};

const app = Vue.createApp({
  template: \`
  <div>
    <button @click="$myMethod">Click me</button>
  </div>
  \`,
});

app.use(plugin);

app.mount('#app');
`,paraId:112,tocIndex:19},{value:"provide",paraId:113,tocIndex:20},{value:" \u548C ",paraId:113,tocIndex:20},{value:"inject",paraId:113,tocIndex:20},{value:" \u7528\u4E8E\u5728\u7EC4\u4EF6\u6811\u4E2D\u4F20\u9012\u6570\u636E\uFF0C\u800C\u4E0D\u9700\u8981\u901A\u8FC7 ",paraId:113,tocIndex:20},{value:"props",paraId:113,tocIndex:20},{value:" \u9010\u5C42\u4F20\u9012\u3002",paraId:113,tocIndex:20},{value:"provide",paraId:114,tocIndex:20},{value:" \u7528\u4E8E\u5728\u7236\u7EC4\u4EF6\u4E2D\u63D0\u4F9B\u6570\u636E\uFF0C",paraId:114,tocIndex:20},{value:"inject",paraId:114,tocIndex:20},{value:" \u7528\u4E8E\u5728\u5B50\u7EC4\u4EF6\u4E2D\u6CE8\u5165\u6570\u636E\u3002",paraId:114,tocIndex:20},{value:`const app = Vue.createApp({
  provide() {
    return {
      user: 'John',
    };
  },
  template: \`
  <div>
    <child />
  </div>
  \`,
});

app.component('child', {
  inject: ['user'],
  template: \`
  <div>
    {{ user }}
  </div>
  \`,
});
`,paraId:115,tocIndex:20},{value:"\u5728",paraId:116,tocIndex:20},{value:"vue3",paraId:116,tocIndex:20},{value:"\u4E2D\u5982\u4E0B\u4F7F\u7528",paraId:116,tocIndex:20},{value:`const app = Vue.createApp({
  setup() {
    const { provide, ref, readonly } = Vue;
    const user = ref('John');
    provide('user', readonly(user));
    provide('changeUser', value => user.value = value))
    return {
      user,
    };
  },
  template: \`
  <div>
    <child />
  </div>
  \`,
});

app.component('child', {
  setup() {
    const { inject } = Vue;
    const user = inject('user');
    const changeUser = inject('changeUser');
    const handleClick = () => {
      changeUser('Tom');
    };
    return {
      user,
      handleClick,
      }
    }
  },
  template: \`
  <div @click="handleClick">
    {{ user }}
  </div>
  \`
  });
`,paraId:117,tocIndex:20}];a.d(e,["texts",0,n])})}]);
