"use strict";(self.webpackChunkanima=self.webpackChunkanima||[]).push([[5375],{7177:(function(n,a,e){e.r(a);const d=[{value:"API",paraId:0},{value:"\u53EF\u4EE5\u901A\u8FC7\u4E13\u7528 ",paraId:1,tocIndex:1},{value:"API",paraId:1,tocIndex:1},{value:" \u8C03\u7528\uFF0C\u6BD4\u5982 ",paraId:1,tocIndex:1},{value:"ChatDeepSeek",paraId:1,tocIndex:1},{value:"\uFF0C",paraId:1,tocIndex:1},{value:"ChatZhipuAI",paraId:1,tocIndex:1},{value:"\uFF08\u667A\u666E\uFF09\uFF0C",paraId:1,tocIndex:1},{value:"ChatTongyi",paraId:1,tocIndex:1},{value:"\uFF08\u5343\u95EE\uFF09 \u7B49\u3002",paraId:1,tocIndex:1},{value:`import os
from dotenv import load_dotenv
from langchain_deepseek import ChatDeepSeek

# \u901A\u8FC7load_dotenv()\u5C06.env\u4E2D\u7684\u53D8\u91CF\u52A0\u8F7D\u4E3A\u73AF\u5883\u53D8\u91CF
# override=True\u8868\u793A\uFF1A\u65E0\u8BBA\u4F60\u5F53\u524D\u7684\u64CD\u4F5C\u7CFB\u7EDF\u3001\u7EC8\u7AEF\u6216\u8005\u865A\u62DF\u73AF\u5883\u4E2D\u662F\u5426\u5DF2\u7ECF\u5B58\u5728\u540C\u540D\u7684\u73AF\u5883\u53D8\u91CF\uFF0C\u90FD\u4F1A\u5F3A\u884C\u7528 .env \u6587\u4EF6\u91CC\u5199\u7684\u503C\u53BB\u8986\u76D6\u5B83
load_dotenv(override=True)

# \u4ECE\u73AF\u5883\u53D8\u91CF\u8BFB\u53D6\u914D\u7F6E
DEEPSEEK_API_KEY = os.getenv("DEEPSEEK_API_KEY")
DEEPSEEK_BASE_URL = os.getenv("DEEPSEEK_BASE_URL")

# \u521B\u5EFADeepSeek LLM
deepseek_llm = ChatDeepSeek(
  api_key=DEEPSEEK_API_KEY, # \u53EF\u9009
  api_base=DEEPSEEK_BASE_URL, # \u53EF\u9009\uFF0C\u6CE8\u610F\uFF1A\u8FD9\u91CC\u662Fapi_base\uFF0C\u4E0D\u662Fbase_url
  model_name="deepseek-v4-flash",
)
print(deepseek_llm.invoke("\u8BF7\u4ECB\u7ECD\u4E00\u4E0B\u4F60\u81EA\u5DF1"))
`,paraId:2,tocIndex:1},{value:"\u7528\u4E13\u7528 ",paraId:3,tocIndex:1},{value:"API",paraId:3,tocIndex:1},{value:" \u8C03\u7528\u7684\u65F6\u5019\uFF0C",paraId:3,tocIndex:1},{value:"api_key",paraId:3,tocIndex:1},{value:" \u548C ",paraId:3,tocIndex:1},{value:"api_base",paraId:3,tocIndex:1},{value:" ",paraId:3,tocIndex:1},{value:"\u53EF\u4EE5\u7701\u7565",paraId:3,tocIndex:1},{value:"\uFF0C\u524D\u63D0\u662F\u5728 ",paraId:3,tocIndex:1},{value:".env",paraId:3,tocIndex:1},{value:" \u6587\u4EF6\u91CC\u5B9A\u4E49\u7684 ",paraId:3,tocIndex:1},{value:"API_KEY",paraId:3,tocIndex:1},{value:" \u548C ",paraId:3,tocIndex:1},{value:"BASE_URL",paraId:3,tocIndex:1},{value:" \u7684\u540D\u5B57\u662F\u8BE5\u5927\u6A21\u578B\u5EFA\u8BAE\u7684\u540D\u5B57\uFF0C\u4ED6\u5C31\u53EF\u4EE5\u81EA\u5DF1\u52A8\u8BFB\u53D6\u5230\u3002",paraId:3,tocIndex:1},{value:"API",paraId:0},{value:"ChatOpenAI",paraId:0},{value:`from langchain_openai import ChatOpenAI

load_dotenv(override=True)

# \u901A\u8FC7ChatOpenAI \u8FDE\u63A5deepseek\u6A21\u578B
DEEPSEEK_API_KEY = os.getenv("DEEPSEEK_API_KEY")
DEEPSEEK_BASE_URL = os.getenv("DEEPSEEK_BASE_URL")

deepseek_llm2 = ChatOpenAI(
  api_key=DEEPSEEK_API_KEY,
  base_url=DEEPSEEK_BASE_URL,
  model="deepseek-v4-flash",
)
`,paraId:4,tocIndex:3},{value:"init_chat_model",paraId:0},{value:`from langchain.chat_models import init_chat_model

model = init_chat_model(
  model="deepseek-v4-flash",
  model_provider="",# \u63D0\u4F9B\u5546:\u6A21\u578B\u540D\u79F0 \u53EF\u5199\u53EF\u4E0D\u5199\u3002
  api_key="your-api-key", # API \u5BC6\u94A5\uFF08\u53EF\u9009\uFF0C\u53EF\u4ECE\u73AF\u5883\u53D8\u91CF\u8BFB\u53D6\uFF09
  temperature=0.7, # \u6E29\u5EA6\u53C2\u6570\uFF08\u53EF\u9009\uFF09
  max_tokens=1000, # \u6700\u5927 token \u6570\uFF08\u53EF\u9009\uFF09
  **kwargs # \u5176\u4ED6\u6A21\u578B\u7279\u5B9A\u53C2\u6570
)
`,paraId:5,tocIndex:4},{value:"init_chat_model",paraId:6,tocIndex:4},{value:" \u5E38\u7528\u53C2\u6570\u5927\u81F4\u5982\u4E0B\u3002\u5177\u4F53\u53EF\u4EE5\u67E5\u770B ",paraId:6,tocIndex:4},{value:"API",paraId:6,tocIndex:4},{value:"\u6587\u6863",paraId:6,tocIndex:4},{value:"\u53C2\u6570",paraId:7,tocIndex:4},{value:"\u7C7B\u578B",paraId:7,tocIndex:4},{value:"\u8BF4\u660E",paraId:7,tocIndex:4},{value:"\u9ED8\u8BA4\u503C",paraId:7,tocIndex:4},{value:"model",paraId:7,tocIndex:4},{value:"str",paraId:7,tocIndex:4},{value:"\u4F7F\u7528\u7684\u7279\u5B9A\u63D0\u4F9B\u5546\u7684\u6A21\u578B\u540D\u79F0\uFF08\u5FC5\u9700\uFF09\u3002",paraId:7,tocIndex:4},{value:"\u6BD4\u5982\uFF1A",paraId:7,tocIndex:4},{value:"openai:gpt-4o",paraId:7,tocIndex:4},{value:"\u3001",paraId:7,tocIndex:4},{value:"groq:gemma2-9b-it",paraId:7,tocIndex:4},{value:"\u65E0",paraId:7,tocIndex:4},{value:"model_provider",paraId:7,tocIndex:4},{value:"str",paraId:7,tocIndex:4},{value:"\u6A21\u578B\u63D0\u4F9B\u5546\u540D\u79F0",paraId:7,tocIndex:4},{value:"\u65E0",paraId:7,tocIndex:4},{value:"api_key",paraId:7,tocIndex:4},{value:"str",paraId:7,tocIndex:4},{value:"API",paraId:7,tocIndex:4},{value:" \u5BC6\u94A5\u3002\u5982\u679C\u4E0D\u63D0\u4F9B\uFF0C\u4F1A\u4ECE\u73AF\u5883\u53D8\u91CF\u4E2D\u8BFB\u53D6\uFF08\u5982 ",paraId:7,tocIndex:4},{value:"DEEPSEEK_API_KEY",paraId:7,tocIndex:4},{value:"\uFF09",paraId:7,tocIndex:4},{value:"None",paraId:7,tocIndex:4},{value:"base_url",paraId:7,tocIndex:4},{value:"str",paraId:7,tocIndex:4},{value:"\u5927\u6A21\u578B\u4F9B\u5E94\u5546 ",paraId:7,tocIndex:4},{value:"API",paraId:7,tocIndex:4},{value:" \u8BF7\u6C42\u5730\u5740\u3002",paraId:7,tocIndex:4},{value:"None",paraId:7,tocIndex:4},{value:"temperature",paraId:7,tocIndex:4},{value:"float",paraId:7,tocIndex:4},{value:"\u63A7\u5236\u8F93\u51FA\u968F\u673A\u6027\uFF0C\u8303\u56F4 0.0-2.0\uFF0C\u6E29\u5EA6\u8D8A\u9AD8\u8F93\u51FA\u8D8A\u968F\u673A\u3002",paraId:7,tocIndex:4},{value:"\u2022 ",paraId:7,tocIndex:4},{value:"0.0",paraId:7,tocIndex:4},{value:"\uFF1A\u6700\u786E\u5B9A\u6027\uFF0C\u8F93\u51FA\u51E0\u4E4E\u4E0D\u53D8",paraId:7,tocIndex:4},{value:"\u2022 ",paraId:7,tocIndex:4},{value:"1.0",paraId:7,tocIndex:4},{value:"\uFF1A\u5E73\u8861\u521B\u9020\u6027\u548C\u4E00\u81F4\u6027",paraId:7,tocIndex:4},{value:"\u2022 ",paraId:7,tocIndex:4},{value:"2.0",paraId:7,tocIndex:4},{value:"\uFF1A\u6700\u968F\u673A\uFF0C\u6700\u6709\u521B\u9020\u6027",paraId:7,tocIndex:4},{value:"0.7",paraId:7,tocIndex:4},{value:"max_tokens",paraId:7,tocIndex:4},{value:"int",paraId:7,tocIndex:4},{value:"\u9650\u5236\u6A21\u578B\u8F93\u51FA\u7684\u6700\u5927 ",paraId:7,tocIndex:4},{value:"token",paraId:7,tocIndex:4},{value:" \u6570\u91CF",paraId:7,tocIndex:4},{value:"None",paraId:7,tocIndex:4},{value:"timeout",paraId:7,tocIndex:4},{value:"float",paraId:7,tocIndex:4},{value:"\u8D85\u65F6\u65F6\u95F4\uFF08\u79D2\uFF09\uFF0C\u8D85\u65F6\u672A\u54CD\u5E94\uFF0C\u8BF7\u6C42\u4F1A\u88AB\u53D6\u6D88\u3002",paraId:7,tocIndex:4},{value:"None",paraId:7,tocIndex:4},{value:"max_retries",paraId:7,tocIndex:4},{value:"int",paraId:7,tocIndex:4},{value:"\u8BF7\u6C42\u5931\u8D25\uFF08\u5982\u7F51\u7EDC\u95EE\u9898\u3001\u901F\u7387\u9650\u5236\uFF09\u65F6\u7684\u6700\u5927\u91CD\u8BD5\u6B21\u6570",paraId:7,tocIndex:4},{value:"6",paraId:7,tocIndex:4},{value:"model_provider",paraId:8,tocIndex:4},{value:" \u53EF\u5199\u53EF\u4E0D\u5199\uFF0C\u4E5F\u53EF\u4EE5\u653E\u5728 ",paraId:8,tocIndex:4},{value:"model",paraId:8,tocIndex:4},{value:" \u91CC\u4E00\u8D77\u5199 ",paraId:8,tocIndex:4},{value:'model="deepseek: deepseek-v4-flash"',paraId:8,tocIndex:4},{value:"\uFF0C\u4ED6\u7684\u503C\u53EF\u4EE5\u5728\u8FD9\u91CC\u67E5\u770B ",paraId:8,tocIndex:4},{value:"init_chat_model",paraId:8,tocIndex:4},{value:"\u6211\u4EEC\u4E5F\u53EF\u4EE5\u7528\u4E2D\u8F6C\u7AD9\u6765\u521D\u59CB\u5316\u5927\u6A21\u578B\uFF0C",paraId:9,tocIndex:5},{value:"OpenRouter",paraId:9,tocIndex:5},{value:" \u548C ",paraId:9,tocIndex:5},{value:"CloseAI",paraId:9,tocIndex:5},{value:"\u3002",paraId:9,tocIndex:5},{value:"OpenRouter",paraId:10,tocIndex:5},{value:" \u53EF\u7528\u7528 ",paraId:10,tocIndex:5},{value:"ChatOpenRouter",paraId:10,tocIndex:5},{value:" \u548C ",paraId:10,tocIndex:5},{value:"ChatOpenAI",paraId:10,tocIndex:5},{value:"\u3002",paraId:10,tocIndex:5},{value:"ChatOpenAI",paraId:10,tocIndex:5},{value:" \u53EA\u80FD\u7528 ",paraId:10,tocIndex:5},{value:"ChatOpenAI",paraId:10,tocIndex:5},{value:"\u3002",paraId:10,tocIndex:5},{value:"\u6240\u4EE5\u8BF4\u540C\u4E00\u4E2A\u5927\u6A21\u578B\uFF0C\u6BD4\u5982 ",paraId:11,tocIndex:5},{value:"deepSeek",paraId:11,tocIndex:5},{value:" \u5C31\u53EF\u4EE5\u7528\u5982\u4E0B\u51E0\u79CD\u65B9\u5F0F\u6765\u542F\u52A8\u3002",paraId:11,tocIndex:5},{value:"\u5F53\u7136\u4E5F\u53EF\u4EE5\u901A\u8FC7 ",paraId:12,tocIndex:6},{value:"ollama",paraId:12,tocIndex:6},{value:" \u90E8\u7F72\u672C\u5730\u5927\u6A21\u578B\u7136\u540E\u7528 ",paraId:12,tocIndex:6},{value:"langchain",paraId:12,tocIndex:6},{value:" \u6765\u542F\u52A8\u3002",paraId:12,tocIndex:6},{value:"ollama",paraId:13,tocIndex:6},{value:" \u4E0B\u8F7D\u5B89\u88C5\u540E\uFF0C\u53EF\u4EE5\u5728 ",paraId:13,tocIndex:6},{value:"setting",paraId:13,tocIndex:6},{value:" \u4E2D\u8BBE\u7F6E\u6A21\u578B\u7684\u4E0B\u8F7D\u5730\u5740\uFF0C\u7136\u540E\u518D ",paraId:13,tocIndex:6},{value:"chat",paraId:13,tocIndex:6},{value:" \u754C\u9762\u4E0B\u8F7D\u9700\u8981\u7684\u6A21\u578B\uFF0C\u6216\u662F\u901A\u8FC7 ",paraId:13,tocIndex:6},{value:"ollama",paraId:13,tocIndex:6},{value:" \u6A21\u578B",paraId:13,tocIndex:6},{value:" \u67E5\u770B\u652F\u6301\u7684\u6A21\u578B\uFF0C\u7136\u540E\u901A\u8FC7\u4E00\u4E0B\u547D\u4EE4\u4E0B\u8F7D\u3002",paraId:13,tocIndex:6},{value:`ollama run deepseek-r1:1.5b
`,paraId:14,tocIndex:6},{value:"ollama",paraId:0},{value:"\u547D\u4EE4",paraId:15,tocIndex:7},{value:"\u4E00\u53E5\u8BDD\u8BF4\u660E",paraId:15,tocIndex:7},{value:"ollama pull ",paraId:15,tocIndex:7},{value:"llama3``",paraId:15,tocIndex:7},{value:"\u4E0B\u8F7D\u6307\u5B9A\u6A21\u578B\uFF08\u4F8B\uFF1A",paraId:15,tocIndex:7},{value:"llama3",paraId:15,tocIndex:7},{value:"\uFF09\u3002",paraId:15,tocIndex:7},{value:"ollama run llama3",paraId:15,tocIndex:7},{value:"\u542F\u52A8\u5E76\u8FDB\u5165\u8BE5\u6A21\u578B\u4EA4\u4E92\u5BF9\u8BDD\u3002",paraId:15,tocIndex:7},{value:"ollama list",paraId:15,tocIndex:7},{value:"\u5217\u51FA\u672C\u673A\u5DF2\u4E0B\u8F7D\u7684\u6240\u6709\u6A21\u578B\u3002",paraId:15,tocIndex:7},{value:"ollama rm llama3",paraId:15,tocIndex:7},{value:"\u5220\u9664\u4E0D\u518D\u9700\u8981\u7684\u6A21\u578B\u4EE5\u8282\u7701\u78C1\u76D8\u3002",paraId:15,tocIndex:7},{value:"ollama cp llama3 my-llama3",paraId:15,tocIndex:7},{value:"\u672C\u5730\u590D\u5236/\u91CD\u547D\u540D\u6A21\u578B\u3002",paraId:15,tocIndex:7},{value:"ollama show llama3",paraId:15,tocIndex:7},{value:"\u67E5\u770B\u6A21\u578B\u8BE6\u7EC6\u4FE1\u606F\uFF08\u53C2\u6570\u3001\u5927\u5C0F\u7B49\uFF09\u3002",paraId:15,tocIndex:7},{value:"ollama create my-model -f ",paraId:15,tocIndex:7},{value:"Modelfile``",paraId:15,tocIndex:7},{value:"\u7528\u81EA\u5B9A\u4E49 ",paraId:15,tocIndex:7},{value:"Modelfile",paraId:15,tocIndex:7},{value:" \u6784\u5EFA\u65B0\u6A21\u578B\u3002",paraId:15,tocIndex:7},{value:"ollama serve",paraId:15,tocIndex:7},{value:"\u542F\u52A8\u540E\u53F0\u670D\u52A1\uFF0C\u4F9B ",paraId:15,tocIndex:7},{value:"API",paraId:15,tocIndex:7},{value:" \u8C03\u7528\u3002",paraId:15,tocIndex:7},{value:"ollama ps",paraId:15,tocIndex:7},{value:"\u67E5\u770B\u5F53\u524D\u6B63\u5728\u8FD0\u884C\u7684\u6A21\u578B\u8FDB\u7A0B\u3002",paraId:15,tocIndex:7},{value:"ollama stop llama3",paraId:15,tocIndex:7},{value:"\u505C\u6B62\u6B63\u5728\u8FD0\u884C\u7684\u6A21\u578B\u3002",paraId:15,tocIndex:7},{value:"ollama --version",paraId:15,tocIndex:7},{value:"\u67E5\u770B\u5B89\u88C5\u7684 ",paraId:15,tocIndex:7},{value:"ollama",paraId:15,tocIndex:7},{value:" \u7248\u672C",paraId:15,tocIndex:7},{value:"langchain",paraId:0},{value:"\u5148\u901A\u8FC7\u4E00\u4E0B\u65B9\u5F0F\u5B89\u88C5\u3002",paraId:16,tocIndex:8},{value:`#pip install langchain-ollama
pip install -qU langchain-ollama
pip install -U ollama
`,paraId:17,tocIndex:8},{value:"\u65B9\u6CD5\u4E00",paraId:18,tocIndex:8},{value:"\uFF1A",paraId:18,tocIndex:8},{value:`from langchain_ollama import ChatOllama

ollama_llm = ChatOllama(
  model="deepseek-r1:1.5b",
  base_url="http://192.168.1.106:11434" #\u5982\u679COllama\u5728\u672C\u5730\u9ED8\u8BA4\u7AEF\u53E3\u8FD0\u884C\uFF0C\u5219\u53EF\u7701\u7565\uFF0C\u6216\u4F7F\u7528http://localhost:11434
)
`,paraId:19,tocIndex:8},{value:"\u65B9\u6CD5\u4E8C",paraId:20,tocIndex:8},{value:"\uFF1A",paraId:20,tocIndex:8},{value:`from langchain.chat_models import init_chat_model

ollama_llm = init_chat_model(
  model="deepseek-r1:1.5b",
  model_provider="ollama",
  # base_url="http://192.168.1.106:11434",
)
`,paraId:21,tocIndex:8},{value:"LangChain",paraId:22,tocIndex:9},{value:" \u63D0\u4F9B\u4E86\u51E0\u79CD\u6838\u5FC3\u7684\u8C03\u7528\u65B9\u5F0F\uFF0C\u4E3B\u8981\u662F ",paraId:22,tocIndex:9},{value:"invoke()",paraId:22,tocIndex:9},{value:"\u3001",paraId:22,tocIndex:9},{value:"stream()",paraId:22,tocIndex:9},{value:" \u548C ",paraId:22,tocIndex:9},{value:"batch()",paraId:22,tocIndex:9},{value:" \u65B9\u6CD5\uFF0C\u4EE5\u53CA\u5B83\u4EEC\u7684\u5F02\u6B65\u7248\u672C ",paraId:22,tocIndex:9},{value:"ainvoke()",paraId:22,tocIndex:9},{value:"\u3001",paraId:22,tocIndex:9},{value:"astream()",paraId:22,tocIndex:9},{value:" \u548C ",paraId:22,tocIndex:9},{value:"abatch()",paraId:22,tocIndex:9},{value:"\u3002",paraId:22,tocIndex:9},{value:"\u65B9\u6CD5",paraId:23,tocIndex:9},{value:"\u8C03\u7528\u65B9\u5F0F",paraId:23,tocIndex:9},{value:"\u9002\u7528\u573A\u666F",paraId:23,tocIndex:9},{value:"invoke()",paraId:23,tocIndex:9},{value:"\u963B\u585E\u5F0F\uFF0C\u4E00\u6B21\u6027\u8FD4\u56DE\u5B8C\u6574\u7ED3\u679C",paraId:23,tocIndex:9},{value:"\u95EE\u7B54\u3001\u6279\u5904\u7406\u4EFB\u52A1\u3001\u65E0\u9700\u5B9E\u65F6\u53CD\u9988\u7684\u573A\u666F\u3002",paraId:23,tocIndex:9},{value:"ainvoke()",paraId:23,tocIndex:9},{value:"\u975E\u963B\u585E\u5F0F\uFF0C\u63D0\u9AD8\u7CFB\u7EDF\u541E\u5410\u91CF",paraId:23,tocIndex:9},{value:"\u9AD8\u5E76\u53D1 ",paraId:23,tocIndex:9},{value:"Web",paraId:23,tocIndex:9},{value:" \u5E94\u7528\u3001",paraId:23,tocIndex:9},{value:"IO",paraId:23,tocIndex:9},{value:" \u5BC6\u96C6\u578B\u4EFB\u52A1\u3002",paraId:23,tocIndex:9},{value:"stream()",paraId:23,tocIndex:9},{value:"\u6D41\u5F0F\u8F93\u51FA\uFF0C\u5B9E\u65F6\u8FD4\u56DE\u6BCF\u4E2A ",paraId:23,tocIndex:9},{value:"token",paraId:23,tocIndex:9},{value:"\u804A\u5929\u673A\u5668\u4EBA\u3001\u957F\u6587\u672C\u751F\u6210\u3001\u9700\u8981\u63D0\u5347\u7528\u6237\u4F53\u9A8C\u7684\u4EA4\u4E92\u5E94\u7528\u3002",paraId:23,tocIndex:9},{value:"asteam()",paraId:23,tocIndex:9},{value:"\u975E\u963B\u585E\u5F0F\uFF0C\u63D0\u9AD8\u7CFB\u7EDF\u541E\u5410\u91CF",paraId:23,tocIndex:9},{value:"\u9AD8\u5E76\u53D1 ",paraId:23,tocIndex:9},{value:"Web",paraId:23,tocIndex:9},{value:" \u5E94\u7528\u3001",paraId:23,tocIndex:9},{value:"IO",paraId:23,tocIndex:9},{value:" \u5BC6\u96C6\u578B\u4EFB\u52A1\u3002",paraId:23,tocIndex:9},{value:"batch()",paraId:23,tocIndex:9},{value:"\u6279\u91CF\u5904\u7406\u591A\u4E2A\u8F93\u5165",paraId:23,tocIndex:9},{value:"\u9AD8\u5E76\u53D1\u573A\u666F\uFF0C\u9700\u8981\u540C\u65F6\u5904\u7406\u5927\u91CF\u8BF7\u6C42\u3002",paraId:23,tocIndex:9},{value:"abatch()",paraId:23,tocIndex:9},{value:"\u975E\u963B\u585E\u5F0F\uFF0C\u63D0\u9AD8\u7CFB\u7EDF\u541E\u5410\u91CF",paraId:23,tocIndex:9},{value:"\u9AD8\u5E76\u53D1 ",paraId:23,tocIndex:9},{value:"Web",paraId:23,tocIndex:9},{value:" \u5E94\u7528\u3001",paraId:23,tocIndex:9},{value:"IO",paraId:23,tocIndex:9},{value:" \u5BC6\u96C6\u578B\u4EFB\u52A1\u3002",paraId:23,tocIndex:9},{value:"invoke",paraId:0},{value:`response = model.invoke(input, config=None)
`,paraId:24,tocIndex:10},{value:"\u53C2\u6570",paraId:25,tocIndex:10},{value:"\u7C7B\u578B",paraId:25,tocIndex:10},{value:"\u8BF4\u660E",paraId:25,tocIndex:10},{value:"\u5FC5\u9700",paraId:25,tocIndex:10},{value:"\u9ED8\u8BA4\u503C",paraId:25,tocIndex:10},{value:"input",paraId:25,tocIndex:10},{value:"str",paraId:25,tocIndex:10},{value:" | ",paraId:25,tocIndex:10},{value:"list[dict]",paraId:25,tocIndex:10},{value:" | ",paraId:25,tocIndex:10},{value:"list[Message]",paraId:25,tocIndex:10},{value:" \u7B49",paraId:25,tocIndex:10},{value:"\u4F60\u8981\u53D1\u9001\u7ED9\u6A21\u578B\u7684\u5185\u5BB9",paraId:25,tocIndex:10},{value:"\u5FC5\u9700",paraId:25,tocIndex:10},{value:"\u65E0",paraId:25,tocIndex:10},{value:"config",paraId:25,tocIndex:10},{value:"dict",paraId:25,tocIndex:10},{value:"\u9AD8\u7EA7\u914D\u7F6E\uFF08\u56DE\u8C03\u51FD\u6570\u3001\u5143\u6570\u636E\u3001\u6807\u7B7E\u7B49\uFF09",paraId:25,tocIndex:10},{value:"\u53EF\u9009",paraId:25,tocIndex:10},{value:"None",paraId:25,tocIndex:10},{value:"\u8F93\u5165\u53EF\u4EE5\u901A\u8FC7\u6587\u672C\u8F93\u5165\u3001\u5B57\u5178\u5217\u8868\u3001\u6D88\u606F\u5BF9\u8C61\u5217\u8868\u7B49\u8C03\u7528\u3002",paraId:26,tocIndex:10},{value:"\u9002\u5408\u5FEB\u901F\u6D4B\u8BD5\uFF0C\u4E0D\u9700\u8981\u4FDD\u7559\u5BF9\u8BDD\u5386\u53F2\u7684\u7B80\u5355\u751F\u6210\u4EFB\u52A1\u3002",paraId:27,tocIndex:11},{value:`import os

from dotenv import load_dotenv
from langchain.chat_models import init_chat_model
from langchain_core.messages import AIMessage, HumanMessage, SystemMessage
from rich import print as rprint

load_dotenv(override=True)

model = init_chat_model(
  model='openai:gpt-6.2-sol',
  api_key=os.getenv('OPENAI_API_KEY'),
  base_url=os.getenv('OPENAI_BASE_URL'),
  # temperature=1.8,
  # max_tokens=15
)

print(model.invoke('\u8BF7\u4ECB\u7ECD\u4F60\u81EA\u5DF1').pretty_print())

`,paraId:28,tocIndex:11},{value:"\u6211\u4EEC\u53EF\u4EE5\u901A\u8FC7\u8C03\u7528 ",paraId:29,tocIndex:11},{value:"pretty_print()",paraId:29,tocIndex:11},{value:" \u6765\u7F8E\u5316\u54CD\u5E94\u3002",paraId:29,tocIndex:11},{value:"\u4E00\u6761\u6D88\u606F\u901A\u5E38\u5305\u542B ",paraId:30,tocIndex:12},{value:"role",paraId:30,tocIndex:12},{value:"\uFF08\u89D2\u8272\uFF09\u3001",paraId:30,tocIndex:12},{value:"content",paraId:30,tocIndex:12},{value:"\uFF08\u5185\u5BB9\uFF09\u7B49\u4FE1\u606F\u3002",paraId:30,tocIndex:12},{value:"\u53EF\u4EE5\u8BBE\u7F6E\u7CFB\u7EDF\u63D0\u793A\uFF0C\u8868\u8FBE\u591A\u8F6E\u5BF9\u8BDD\u5386\u53F2\uFF0C",paraId:31,tocIndex:12},{value:"JSON",paraId:31,tocIndex:12},{value:" \u517C\u5BB9\uFF0C\u6613\u4E8E\u5E8F\u5217\u5316\u548C\u7F51\u7EDC\u4F20\u8F93\uFF0C\u751F\u4EA7\u73AF\u5883\u63A8\u8350\u3002",paraId:31,tocIndex:12},{value:`
messages=[
  { "role": "system", "content": "\u4F60\u662F\u4E00\u4E2A\u4E13\u4E1A\u7684\u6570\u5B66\u8001\u5E08"},
  { "role": "user", "content": "1+1=?" },
]

# \u6DFB\u52A0\u77ED\u671F\u8BB0\u5FC6
conversation=[
  { "role": "system", "content": "\u4F60\u662F\u4E00\u4E2A\u53CB\u597D\u7684AI\u52A9\u624B" },
  { "role": "user", "content": "\u4F60\u597D\uFF0C\u6211\u53EB\u5C0F\u660E" }
]

response1 = model.invoke(conversation)
print(response1.content)

conversation.append({ "role":"assistant", "content": response1.content })
conversation.append({ "role":"user", "content": "\u6211\u53EB\u4EC0\u4E48\u540D\u5B57" })

response2 = model.invoke(conversation)
print(response2.content)
`,paraId:32,tocIndex:12},{value:"\u4E00\u822C\u89D2\u8272\u5305\u62EC\u5982\u4E0B\u51E0\u4E2A\u3002",paraId:33,tocIndex:12},{value:"\u89D2\u8272",paraId:34,tocIndex:12},{value:"\u82F1\u6587",paraId:34,tocIndex:12},{value:"\u4F5C\u7528",paraId:34,tocIndex:12},{value:"\u793A\u4F8B",paraId:34,tocIndex:12},{value:"system",paraId:34,tocIndex:12},{value:"System",paraId:34,tocIndex:12},{value:"\u8BBE\u5B9A ",paraId:34,tocIndex:12},{value:"AI",paraId:34,tocIndex:12},{value:" \u7684\u884C\u4E3A\u3001\u89D2\u8272\u3001\u89C4\u5219",paraId:34,tocIndex:12},{value:'"\u4F60\u662F\u4E00\u4E2A\u4E13\u4E1A\u7684 ',paraId:34,tocIndex:12},{value:"Python",paraId:34,tocIndex:12},{value:' \u5BFC\u5E08"',paraId:34,tocIndex:12},{value:"user",paraId:34,tocIndex:12},{value:"Human/User",paraId:34,tocIndex:12},{value:"\u7528\u6237\u7684\u8F93\u5165/\u95EE\u9898",paraId:34,tocIndex:12},{value:'"\u4EC0\u4E48\u662F\u88C5\u9970\u5668\uFF1F"',paraId:34,tocIndex:12},{value:"assistant",paraId:34,tocIndex:12},{value:"AI/Assistant",paraId:34,tocIndex:12},{value:"AI",paraId:34,tocIndex:12},{value:" \u7684\u5386\u53F2\u56DE\u590D\uFF08\u7528\u4E8E\u5BF9\u8BDD\u4E0A\u4E0B\u6587\uFF09",paraId:34,tocIndex:12},{value:'"\u88C5\u9970\u5668\u662F\u4E00\u79CD\u8BBE\u8BA1\u6A21\u5F0F..."',paraId:34,tocIndex:12},{value:"\u4F7F\u7528\u5185\u7F6E\u7684\u6D88\u606F\u7C7B\uFF08\u5982 ",paraId:35,tocIndex:13},{value:"SystemMessage",paraId:35,tocIndex:13},{value:"\u3001",paraId:35,tocIndex:13},{value:"HumanMessage",paraId:35,tocIndex:13},{value:"\u3001",paraId:35,tocIndex:13},{value:"AIMessage",paraId:35,tocIndex:13},{value:"\uFF09\uFF0C\u5C06\u6D88\u606F\u5BF9\u8C61\u5217\u8868\u8F93\u5165\u6A21\u578B\u3002",paraId:35,tocIndex:13},{value:"\u9700\u8981\u7C7B\u578B\u68C0\u67E5\uFF08\u9488\u5BF9\u5927\u578B\u9879\u76EE\uFF09\u3001",paraId:36,tocIndex:13},{value:"IDE",paraId:36,tocIndex:13},{value:" \u81EA\u52A8\u8865\u5168\u7684\u573A\u666F\u3002",paraId:36,tocIndex:13},{value:"\u6D88\u606F\u7C7B\u578B\u5BF9\u7167",paraId:37,tocIndex:13},{value:"\uFF1A",paraId:37,tocIndex:13},{value:"\u6D88\u606F\u7C7B",paraId:38,tocIndex:13},{value:"\u5BF9\u5E94\u5B57\u5178\u683C\u5F0F",paraId:38,tocIndex:13},{value:"\u4F5C\u7528",paraId:38,tocIndex:13},{value:"SystemMessage",paraId:38,tocIndex:13},{value:'{"role": "system", ...}',paraId:38,tocIndex:13},{value:"\u7CFB\u7EDF\u63D0\u793A",paraId:38,tocIndex:13},{value:"HumanMessage",paraId:38,tocIndex:13},{value:'{"role": "user", ...}',paraId:38,tocIndex:13},{value:"\u7528\u6237\u8F93\u5165",paraId:38,tocIndex:13},{value:"AIMessage",paraId:38,tocIndex:13},{value:'{"role": "assistant", ...}',paraId:38,tocIndex:13},{value:"AI",paraId:38,tocIndex:13},{value:" \u56DE\u590D",paraId:38,tocIndex:13},{value:`messages=[
  SystemMessage(content="\u4F60\u662F\u4E13\u4E1A\u7684\u6570\u5B66\u8001\u5E08"),
  HumanMessage(content="\u5E2E\u6211\u89E3\u91CA\u4E0B\u4EC0\u4E48\u4E8B\u6590\u6CE2\u90A3\u5951\u6570\u5217")
]

response1 = model.invoke(messages),
print(f"\u7B2C\u4E00\u6B21\u56DE\u7B54: {response1[0].content}")

rprint(response1)

# \u6DFB\u52A0\u77ED\u671F\u8BB0\u5FC6
messages.append(AIMessage(content=response1[0].content))
messages.append(HumanMessage(content="\u6211\u521A\u624D\u95EE\u4E86\u4EC0\u4E48\u95EE\u9898"))

response2 = model.invoke(messages),
print(f"\u7B2C\u4E8C\u6B21\u56DE\u7B54:{response2[0].content}")
`,paraId:39,tocIndex:13},{value:"\u6211\u4EEC\u53EF\u4EE5\u901A\u8FC7 ",paraId:40,tocIndex:13},{value:"rich",paraId:40,tocIndex:13},{value:" \u6765\u683C\u5F0F\u5316\u54CD\u5E94\u6570\u636E\u3002",paraId:40,tocIndex:13},{value:`AIMessage(
# --- \u6838\u5FC3\u5185\u5BB9 ---

  content='2 + 3 * 2 = **8**', # \u6A21\u578B\u751F\u6210\u7684\u6700\u7EC8\u6587\u672C\u7B54\u6848
  additional_kwargs={
    'refusal': None# \u6A21\u578B\u62D2\u7EDD\u56DE\u7B54\u7684\u60C5\u51B5\uFF08\u5982\u89E6\u78B0\u5B89\u5168\u7B56\u7565\uFF09\uFF0CNone \u8868\u793A\u6B63\u5E38\u56DE\u7B54
  },
  # --- \u54CD\u5E94\u5143\u6570\u636E\uFF08API \u8FD4\u56DE\u7684\u8BE6\u7EC6\u539F\u59CB\u6570\u636E\uFF09 ---
  response_metadata={
    'token_usage': {
      'completion_tokens': 15, # \u751F\u6210\u56DE\u7B54\u6D88\u8017\u7684 Token \u6570\uFF08\u8F93\u51FA\uFF09
      'prompt_tokens': 16, # \u7528\u6237\u8F93\u5165\u6D88\u8017\u7684 Token \u6570\uFF08\u8F93\u5165\uFF09
      'total_tokens': 31, # \u672C\u6B21\u4EA4\u4E92\u603B\u5171\u6D88\u8017\u7684 Token
      'completion_tokens_details': {
      'accepted_prediction_tokens': 0, # \u9884\u6D4B\u6027\u751F\u6210\u7684 Token \u6570
      'audio_tokens': 0, # \u97F3\u9891\u751F\u6210\u6D88\u8017\uFF08\u5982\u6709\uFF09
      'reasoning_tokens': 0,# \u63A8\u7406\u6A21\u578B\uFF08\u5982 o1\uFF09\u601D\u8003\u8FC7\u7A0B\u6D88\u8017\u7684 Token
      'rejected_prediction_tokens': 0 # \u88AB\u62D2\u7EDD\u7684\u9884\u6D4B Token
    },
    'prompt_tokens_details': {
    'audio_tokens': 0, # \u8F93\u5165\u4E2D\u7684\u97F3\u9891 Token \u6570
    'cached_tokens': 0 # \u547D\u4E2D\u7684\u7F13\u5B58 Token \u6570\uFF08\u80FD\u7701\u94B1/\u63D0\u901F\uFF09
    },
    # --- \u5EF6\u8FDF\u6027\u80FD\u76D1\u63A7\uFF08\u5355\u4F4D\uFF1A\u6BEB\u79D2 ms\uFF09 ---
    'latency_checkpoint': {
    'engine_tbt_ms': 4, # \u5F15\u64CE Token \u95F4\u5E73\u5747\u95F4\u9694\u65F6\u95F4
    'engine_ttft_ms': 36, # \u5F15\u64CE\u751F\u6210\u9996\u4E2A Token \u7684\u65F6\u95F4
    'engine_ttlt_ms': 100, # \u5F15\u64CE\u751F\u6210\u6700\u540E\u4E00\u4E2A Token \u7684\u65F6\u95F4
    'pre_inference_ms': 86, # \u63A8\u7406\u524D\u7684\u9884\u5904\u7406\u8017\u65F6(\u5B89\u5168\u5BA1\u6838\u3001Token \u5316\u7B49\u9884\u5904\u7406)
    'service_tbt_ms': 4, # \u670D\u52A1\u7AEFtoken\u4E0Etoken\u4E4B\u95F4\u751F\u6210\u7684\u95F4\u9694\u65F6\u95F4\uFF0C\u51B3\u5B9A\u4E86\u6253\u5B57\u673A\u6548\u679C\u662F\u5426\u4E1D\u6ED1\u3002
    'service_ttft_ms': 280, # \u670D\u52A1\u7AEF\u63A5\u6536\u5230\u8BF7\u6C42\u5230\u8F93\u51FA\u9996\u5B57\u7684\u603B\u65F6\u95F4
    'service_ttlt_ms': 338, # \u670D\u52A1\u7AEF\u5B8C\u6210\u5168\u90E8\u8F93\u51FA\u7684\u603B\u65F6\u95F4
    'total_duration_ms': 259, # \u672C\u6B21\u8BF7\u6C42\u5728\u7CFB\u7EDF\u4E2D\u8BB0\u5F55\u7684\u603B\u6301\u7EED\u65F6\u957F
    'user_visible_ttft_ms': 194 # \u7528\u6237\u770B\u5230\u7B2C\u4E00\u4E2A\u5B57\u8DF3\u51FA\u6765\u7B49\u5F85\u7684\u65F6\u95F4
    }
  },
  'model_provider': 'openai', # \u6A21\u578B\u4F9B\u5E94\u5546
  'model_name': 'gpt-5.4-mini-2026-03-17', # \u4F7F\u7528\u7684\u5177\u4F53\u6A21\u578B\u7248\u672C
  'system_fingerprint': None, # \u7CFB\u7EDF\u6307\u7EB9\uFF0C\u7528\u4E8E\u8FFD\u8E2A\u6A21\u578B\u540E\u7AEF\u7684\u914D\u7F6E\u53D8\u66F4
  'id': 'chatcmpl-DgWobsxhDOqzjqVFwbZYKRnovpEiV', #API\u5C42\u9762\u7684\u54CD\u5E94 ID
  'service_tier': 'default', # \u670D\u52A1\u5C42\u7EA7\uFF08\u5982\u6309\u91CF\u4ED8\u8D39\u6216\u8BA2\u9605\uFF09
  'finish_reason': 'stop', # \u505C\u6B62\u539F\u56E0\uFF1Astop\uFF08\u81EA\u7136\u7ED3\u675F\uFF09\u3001length\uFF08\u957F\u5EA6\u53D7\u9650\uFF09
  'logprobs': None # \u5BF9\u6570\u6982\u7387\uFF08\u901A\u5E38\u7528\u4E8E\u5206\u6790\u8BCD\u6C47\u9009\u62E9\u7684\u53EF\u80FD\u6027\uFF09
  },
  # --- LangChain \u5185\u90E8\u6807\u8BC6 ---
  id='lc_run--019e3659-5ee2-7b62-bc8a-741e27374b43-0',
  # LangChain \u8FFD\u8E2A\u6B64\u6761\u8FD0\u884C\u7684\u552F\u4E00 ID
  # --- \u5DE5\u5177\u8C03\u7528\u4FE1\u606F ---
  tool_calls=[
    {
      'name': 'get_weather', # \u5E94\u8C03\u7528\u7684\u5DE5\u5177\u540D
      'args': {'city': '\u676D\u5DDE'}, # \u8C03\u7528\u5DE5\u5177\u7684\u53C2\u6570
      'id': 'call_00_gIXYOD1Q1OkEXmdDBqXR1578', # \u5DE5\u5177\u8C03\u7528\u7684\u552F\u4E00\u6807\u8BC6ID
      'type': 'tool_call'
    },
    {
      'name': 'get_news',
      'args': {},
      'id': 'call_01_jD3phD5PEaIZf0mVLhKt0861',
      'type': 'tool_call'
    }
  ], # \u6B63\u5E38\u89E6\u53D1\u7684\u5916\u90E8\u5DE5\u5177\u8C03\u7528\u5217\u8868
  invalid_tool_calls=[], # \u89E6\u53D1\u5931\u8D25\u6216\u683C\u5F0F\u9519\u8BEF\u7684\u5DE5\u5177\u8C03\u7528
  # --- \u7EDF\u4E00\u6D88\u8017\u5143\u6570\u636E\uFF08LangChain \u6807\u51C6\u5316\u540E\u7684\u6D88\u8017\u683C\u5F0F\uFF09 ---
  usage_metadata={
    'input_tokens': 16, # \u8F93\u5165 Token \u6570
    'output_tokens': 15, # \u8F93\u51FA Token \u6570
    'total_tokens': 31, # \u603B Token \u6570
    'input_token_details': {
      'audio': 0,
      'cache_read': 0 # \u4ECE\u7F13\u5B58\u4E2D\u8BFB\u53D6\u7684\u8F93\u5165\u6570\u91CF
    },
    'output_token_details': {
      'audio': 0,
      'reasoning': 0 # \u5305\u542B\u5728\u8F93\u51FA\u4E2D\u7684\u63A8\u7406 Token
    }
  }
)
`,paraId:41,tocIndex:13},{value:"1. \u6838\u5FC3\u5185\u5BB9\u4E0E\u57FA\u672C\u4FE1\u606F",paraId:42,tocIndex:13},{value:"content",paraId:43,tocIndex:13},{value:"\uFF1A\u6A21\u578B\u751F\u6210\u7684\u6587\u672C\u56DE\u7B54\u3002\u8FD9\u662F\u4F60\u6700\u5173\u5FC3\u7684\u6838\u5FC3\u8F93\u51FA\u3002",paraId:43,tocIndex:13},{value:"id",paraId:43,tocIndex:13},{value:"\uFF1A\u672C\u6B21\u8FD0\u884C\u5728 ",paraId:43,tocIndex:13},{value:"LangChain",paraId:43,tocIndex:13},{value:" \u5185\u90E8\u751F\u6210\u7684\u552F\u4E00\u6807\u8BC6\u7B26\uFF08",paraId:43,tocIndex:13},{value:"Run ID",paraId:43,tocIndex:13},{value:"\uFF09\u3002",paraId:43,tocIndex:13},{value:"additional_kwargs",paraId:43,tocIndex:13},{value:"\uFF1A\u5305\u542B\u7279\u5B9A\u4F9B\u5E94\u5546\u7684\u989D\u5916\u53C2\u6570\u3002",paraId:43,tocIndex:13},{value:"refusal",paraId:43,tocIndex:13},{value:"\uFF1A\u5982\u679C\u6A21\u578B\u62D2\u7EDD\u56DE\u7B54\uFF08\u6D89\u53CA\u654F\u611F\u653F\u7B56\uFF09\uFF0C\u6B64\u5904\u4F1A\u663E\u793A\u62D2\u7EDD\u539F\u56E0\u3002",paraId:43,tocIndex:13},{value:"2. \u6D88\u8017\u7EDF\u8BA1\uFF08",paraId:44,tocIndex:13},{value:"Token Usage",paraId:44,tocIndex:13},{value:"\uFF09",paraId:44,tocIndex:13},{value:"\u8FD9\u90E8\u5206\u51B3\u5B9A\u4E86\u4F60\u8FD9\u4E00\u884C\u8F93\u5165\u64CD\u4F5C\u82B1\u4E86\u591A\u5C11\u94B1\uFF1A",paraId:45,tocIndex:13},{value:"prompt_tokens",paraId:46,tocIndex:13},{value:" / ",paraId:46,tocIndex:13},{value:"input_tokens",paraId:46,tocIndex:13},{value:"\uFF1A\u8F93\u5165 ",paraId:46,tocIndex:13},{value:"Token",paraId:46,tocIndex:13},{value:" \u6570\u3002\u4F60\u53D1\u9001\u7ED9\u6A21\u578B\u7684\u95EE\u9898\u957F\u5EA6\u3002",paraId:46,tocIndex:13},{value:"completion_tokens",paraId:46,tocIndex:13},{value:" / ",paraId:46,tocIndex:13},{value:"output_tokens",paraId:46,tocIndex:13},{value:"\uFF1A\u8F93\u51FA ",paraId:46,tocIndex:13},{value:"Token",paraId:46,tocIndex:13},{value:" \u6570\u3002\u6A21\u578B\u56DE\u7B54\u751F\u6210\u7684\u957F\u5EA6\u3002",paraId:46,tocIndex:13},{value:"total_tokens",paraId:46,tocIndex:13},{value:"\uFF1A\u603B\u6D88\u8017\u3002\u4E24\u8005\u4E4B\u548C\u3002",paraId:46,tocIndex:13},{value:"reasoning_tokens",paraId:46,tocIndex:13},{value:"\uFF1A\u63A8\u7406 ",paraId:46,tocIndex:13},{value:"Token",paraId:46,tocIndex:13},{value:" \u6570\u3002\u5982\u679C\u662F ",paraId:46,tocIndex:13},{value:"O1/O3",paraId:46,tocIndex:13},{value:" \u7B49\u63A8\u7406\u6A21\u578B\uFF0C\u8FD9\u91CC\u4F1A\u663E\u793A\u5B83\u5728\u201C\u601D\u8003\u201D\u65F6\u6D88\u8017\u7684 ",paraId:46,tocIndex:13},{value:"Token",paraId:46,tocIndex:13},{value:"\u3002",paraId:46,tocIndex:13},{value:"cached_tokens",paraId:46,tocIndex:13},{value:"\uFF1A\u7F13\u5B58\u547D\u4E2D\u7684 ",paraId:46,tocIndex:13},{value:"Token",paraId:46,tocIndex:13},{value:" \u6570\u3002\u91CD\u590D\u63D0\u95EE\u65F6\uFF0C\u5982\u679C\u547D\u4E2D\u4E86\u6A21\u578B\u5546\u7684\u7F13\u5B58\uFF0C\u8FD9\u90E8\u5206\u8D39\u7528\u901A\u5E38\u66F4\u4F4E\u3002",paraId:46,tocIndex:13},{value:"3. \u54CD\u5E94\u5143\u6570\u636E\uFF08",paraId:47,tocIndex:13},{value:"Response Metadata",paraId:47,tocIndex:13},{value:"\uFF09",paraId:47,tocIndex:13},{value:"\u8FD9\u90E8\u5206\u662F ",paraId:48,tocIndex:13},{value:"API",paraId:48,tocIndex:13},{value:" \u8FD4\u56DE\u7684\u539F\u59CB\u8BE6\u7EC6\u4FE1\u606F\uFF1A",paraId:48,tocIndex:13},{value:"model_name",paraId:49,tocIndex:13},{value:"\uFF1A\u5B9E\u9645\u8C03\u7528\u7684\u6A21\u578B\u5177\u4F53\u7248\u672C\uFF08\u5982 ",paraId:49,tocIndex:13},{value:"gpt-5.4-mini",paraId:49,tocIndex:13},{value:"\uFF09\u3002",paraId:49,tocIndex:13},{value:"model_provider",paraId:49,tocIndex:13},{value:"\uFF1A\u6A21\u578B\u4F9B\u5E94\u5546\uFF08\u5982 ",paraId:49,tocIndex:13},{value:"openai",paraId:49,tocIndex:13},{value:"\uFF09\u3002",paraId:49,tocIndex:13},{value:"finish_reason",paraId:49,tocIndex:13},{value:`\uFF1A\u751F\u6210\u505C\u6B62\u7684\u539F\u56E0\u3002
`,paraId:49,tocIndex:13},{value:"stop",paraId:50,tocIndex:13},{value:"\uFF1A\u6B63\u5E38\u56DE\u7B54\u7ED3\u675F\u3002",paraId:50,tocIndex:13},{value:"length",paraId:50,tocIndex:13},{value:"\uFF1A\u8FBE\u5230\u6700\u5927 ",paraId:50,tocIndex:13},{value:"Token",paraId:50,tocIndex:13},{value:" \u9650\u5236\u88AB\u622A\u65AD\u3002",paraId:50,tocIndex:13},{value:"system_fingerprint",paraId:49,tocIndex:13},{value:"\uFF1A\u7CFB\u7EDF\u6307\u7EB9\uFF0C\u7528\u4E8E\u8FFD\u8E2A\u6A21\u578B\u540E\u7AEF\u7684\u914D\u7F6E\u53D8\u66F4\u3002",paraId:49,tocIndex:13},{value:"4. \u6027\u80FD\u4E0E\u5EF6\u8FDF\uFF08",paraId:51,tocIndex:13},{value:"Latency Checkpoint",paraId:51,tocIndex:13},{value:"\uFF09",paraId:51,tocIndex:13},{value:"\u8FD9\u662F\u9488\u5BF9 ",paraId:52,tocIndex:13},{value:"API",paraId:52,tocIndex:13},{value:" \u54CD\u5E94\u901F\u5EA6\u7684\u6DF1\u5EA6\u62C6\u89E3\uFF08\u5355\u4F4D\u901A\u5E38\u4E3A\u6BEB\u79D2 ",paraId:52,tocIndex:13},{value:"ms",paraId:52,tocIndex:13},{value:"\uFF09\uFF1A",paraId:52,tocIndex:13},{value:"total_duration_ms",paraId:53,tocIndex:13},{value:"\uFF1A\u603B\u8017\u65F6\u3002\u4ECE\u8BF7\u6C42\u53D1\u51FA\u5230\u5B8C\u5168\u6536\u5230\u7684\u603B\u65F6\u95F4\uFF08",paraId:53,tocIndex:13},{value:"259 ms",paraId:53,tocIndex:13},{value:"\uFF09\u3002",paraId:53,tocIndex:13},{value:"user_visible_ttft_ms",paraId:53,tocIndex:13},{value:"\uFF1A\u9996\u5B57\u5230\u8FBE\u65F6\u95F4\u3002\u7528\u6237\u770B\u5230\u7B2C\u4E00\u4E2A\u5B57\u8DF3\u51FA\u6765\u7B49\u5F85\u7684\u65F6\u95F4\uFF08",paraId:53,tocIndex:13},{value:"194 ms",paraId:53,tocIndex:13},{value:"\uFF09\uFF0C\u8FD9\u662F\u4F53\u611F\u5FEB\u6162\u7684\u5173\u952E\u3002",paraId:53,tocIndex:13},{value:"engine_ttft_ms",paraId:53,tocIndex:13},{value:"\uFF1A\u5F15\u64CE\u5C42\u9762\u7684\u9996\u5B57\u5230\u8FBE\u65F6\u95F4\uFF08",paraId:53,tocIndex:13},{value:"36 ms",paraId:53,tocIndex:13},{value:"\uFF09\u3002",paraId:53,tocIndex:13},{value:"engine_ttlt_ms",paraId:53,tocIndex:13},{value:"\uFF1A\u5F15\u64CE\u751F\u6210\u6700\u540E\u4E00\u4E2A\u5B57\u7684\u65F6\u95F4\uFF08",paraId:53,tocIndex:13},{value:"100 ms",paraId:53,tocIndex:13},{value:"\uFF09\u3002",paraId:53,tocIndex:13},{value:"pre_inference_ms",paraId:53,tocIndex:13},{value:"\uFF1A\u63A8\u7406\u524D\u5904\u7406\u8017\u65F6\u3002\u5305\u62EC\u5B89\u5168\u5BA1\u6838\u3001",paraId:53,tocIndex:13},{value:"Token",paraId:53,tocIndex:13},{value:" \u5316\u7B49\u9884\u5904\u7406\uFF08",paraId:53,tocIndex:13},{value:"86 ms",paraId:53,tocIndex:13},{value:"\uFF09\u3002",paraId:53,tocIndex:13},{value:"service_tbt_ms",paraId:53,tocIndex:13},{value:"\uFF1A",paraId:53,tocIndex:13},{value:"Time Between Tokens",paraId:53,tocIndex:13},{value:"\u3002\u5B57\u4E0E\u5B57\u4E4B\u95F4\u751F\u6210\u7684\u95F4\u9694\u65F6\u95F4\uFF0C\u51B3\u5B9A\u4E86\u6253\u5B57\u673A\u6548\u679C\u662F\u5426\u4E1D\u6ED1\u3002",paraId:53,tocIndex:13},{value:"5. \u5DE5\u5177\u8C03\u7528\u4FE1\u606F",paraId:54,tocIndex:13},{value:"tool_calls",paraId:55,tocIndex:13},{value:"\uFF1A\u7ED3\u6784\u5316\u5DE5\u5177\u8C03\u7528\u5217\u8868\u3002\u5982\u679C\u6A21\u578B\u51B3\u5B9A\u8C03\u7528\u67D0\u4E2A ",paraId:55,tocIndex:13},{value:"Python",paraId:55,tocIndex:13},{value:" \u51FD\u6570\u6216\u641C\u7D22\u5DE5\u5177\uFF0C\u53C2\u6570\u4F1A\u5728\u8FD9\u91CC\u3002",paraId:55,tocIndex:13},{value:"invalid_tool_calls",paraId:55,tocIndex:13},{value:"\uFF1A\u683C\u5F0F\u9519\u8BEF\u7684\u5DE5\u5177\u8C03\u7528\u5C1D\u8BD5\u3002",paraId:55,tocIndex:13},{value:"\u8FD9\u6837\u4EE5\u540E\u6211\u4EEC\u5C31\u53EF\u4EE5\u901A\u8FC7\u76F8\u5E94\u6570\u636E\u83B7\u53D6\u4E00\u4E9B\u6211\u4EEC\u9700\u8981\u7684\u4FE1\u606F\u3002",paraId:56,tocIndex:13},{value:`response = model.invoke("\u7528\u4E00\u53E5\u8BDD\u89E3\u91CA\u4EC0\u4E48\u662F AI")
# 1. \u83B7\u53D6\u56DE\u590D\u5185\u5BB9
print("AI \u56DE\u590D:", response.content)
# 2. \u83B7\u53D6\u54CD\u5E94\u5143\u6570\u636E
metadata = response.response_metadata
print(f"\u4F7F\u7528\u7684\u6A21\u578B: {metadata['model_name']}")
print(f"\u7ED3\u675F\u539F\u56E0: {metadata['finish_reason']}")
print(f"\u6A21\u578B\u63D0\u4F9B\u5546\uFF1A{metadata['model_provider']}\\n")
# 3. \u83B7\u53D6 Token \u4F7F\u7528\u60C5\u51B5
usage = metadata.get('token_usage', {})
print(f"\u8F93\u5165 tokens: {usage.get('prompt_tokens')}")
print(f"\u8F93\u51FA tokens: {usage.get('completion_tokens')}")
print(f"\u603B\u8BA1 tokens: {usage.get('total_tokens')}")
# 4. \u83B7\u53D6\u6D88\u606F ID
print(f"\u6D88\u606F ID: {response.id}")

`,paraId:57,tocIndex:13},{value:"stream",paraId:0},{value:"\u6D41\u5F0F\u8C03\u7528\uFF0C\u5B9E\u65F6\u8FD4\u56DE\u54CD\u5E94\u7247\u6BB5\u3002\u8C03\u7528\u540E\u8FD4\u56DE\u4E00\u4E2A\u8FED\u4EE3\u5668\uFF08",paraId:58,tocIndex:14},{value:"iterator",paraId:58,tocIndex:14},{value:"\uFF09\uFF0C\u53EF\u4EE5\u901A\u8FC7\u5FAA\u73AF\u6765\u5B9E\u65F6\u5904\u7406\u6BCF\u4E00\u4E2A\u65B0\u751F\u6210\u7684 ",paraId:58,tocIndex:14},{value:"chunk",paraId:58,tocIndex:14},{value:" \u5185\u5BB9\u5757\u3002",paraId:58,tocIndex:14},{value:`for chunk in model.stream("\u5E2E\u6211\u5199\u4E00\u9996\u4E03\u8A00\u7EDD\u53E5"):
    print(chunk.text, end="", flush=True)
`,paraId:59,tocIndex:14},{value:"\u5B83\u7684\u8F93\u5165\u5185\u5BB9\u7684\u7C7B\u578B\u548C ",paraId:60,tocIndex:14},{value:"invoke",paraId:60,tocIndex:14},{value:" \u7684\u7C7B\u578B\u662F\u4E00\u6837\u7684\u3002",paraId:60,tocIndex:14},{value:"stream()",paraId:61,tocIndex:14},{value:" \u65B9\u5F0F\u7684\u4F18\u70B9",paraId:61,tocIndex:14},{value:"\uFF1A",paraId:61,tocIndex:14},{value:"\u54CD\u5E94\u901F\u5EA6\u66F4\u5FEB \u2014 \u7528\u6237\u4E0D\u5FC5\u7B49\u5F85\u5B8C\u6574\u8F93\u51FA",paraId:62,tocIndex:14},{value:"\u4EA4\u4E92\u4F53\u9A8C\u66F4\u6D41\u7545 \u2014 \u5C24\u5176\u5728\u957F\u6587\u672C\u6216\u590D\u6742\u63A8\u7406\u573A\u666F\u4E0B",paraId:62,tocIndex:14},{value:"\u53EF\u5B9E\u65F6\u5C55\u793A\u6A21\u578B\u601D\u8003\u8FC7\u7A0B",paraId:62,tocIndex:14},{value:"batch",paraId:0},{value:"batch()",paraId:63,tocIndex:15},{value:" \u65B9\u6CD5\u5141\u8BB8\u4E00\u6B21\u6027\u53D1\u9001\u4E00\u7EC4\u8BF7\u6C42\uFF08\u542B\u591A\u6761\u72EC\u7ACB\u8BF7\u6C42\uFF09\uFF0C\u6A21\u578B\u4F1A\u5728\u540E\u53F0\u5E76\u884C\u5904\u7406\uFF0C\u7136\u540E",paraId:63,tocIndex:15},{value:"\u6309\u539F\u59CB\u8F93\u5165\u987A\u5E8F",paraId:63,tocIndex:15},{value:"\u8FD4\u56DE\u6240\u6709\u7ED3\u679C\u7684\u5217\u8868\u3002",paraId:63,tocIndex:15},{value:"\u4E0E\u9010\u4E2A\u987A\u5E8F\u8C03\u7528\uFF08",paraId:64,tocIndex:15},{value:"invoke",paraId:64,tocIndex:15},{value:"\uFF09\u76F8\u6BD4\uFF0C\u80FD\u5927\u5E45",paraId:64,tocIndex:15},{value:"\u51CF\u5C11\u7F51\u7EDC\u5F80\u8FD4\u5F00\u9500",paraId:64,tocIndex:15},{value:"\u548C",paraId:64,tocIndex:15},{value:"\u7B49\u5F85\u65F6\u95F4",paraId:64,tocIndex:15},{value:"\uFF0C\u663E\u8457\u63D0\u5347\u6027\u80FD\u3001\u964D\u4F4E\u6210\u672C\u3002",paraId:64,tocIndex:15},{value:"\u9002\u7528\u573A\u666F",paraId:65,tocIndex:15},{value:"\uFF1A\u6587\u6863\u6458\u8981\u3001\u6279\u91CF\u95EE\u7B54\u3001\u6570\u636E\u9884\u5904\u7406\u3001\u591A\u6837\u672C\u5206\u7C7B\u7B49\u3002",paraId:65,tocIndex:15},{value:`messages= [
  "\u4ECB\u7ECD\u4E0B\u4F60\u81EA\u5DF1",
  "2+3=?",
  "\u6210\u90FD\u5C5E\u4E8E\u54EA\u4E2A\u7701\uFF1F"
]

for res in model.batch(messages):
  print(res.content)
`,paraId:66,tocIndex:15},{value:"\u4E5F\u53EF\u4EE5\u901A\u8FC7 ",paraId:67,tocIndex:15},{value:"batch_as_completed()",paraId:67,tocIndex:15},{value:" ",paraId:67,tocIndex:15},{value:"\u6309\u5B8C\u6210\u7684\u987A\u5E8F",paraId:67,tocIndex:15},{value:"\u8FD4\u56DE\u7ED3\u679C\uFF0C\u7ED3\u679C\u53EF\u80FD\u662F\u4E71\u5E8F\u7684\u3002",paraId:67,tocIndex:15},{value:"\u6BCF\u4E2A\u8FD4\u56DE\u7684\u54CD\u5E94\u90FD\u88AB\u653E\u5728\u4E00\u4E2A",paraId:68,tocIndex:15},{value:"\u5143\u7EC4",paraId:68,tocIndex:15},{value:"\u4E2D\uFF0C\u5143\u7EC4\u7684\u7B2C\u4E00\u4E2A\u5143\u7D20\u662F\u539F\u59CB\u8F93\u5165\u7684 ",paraId:68,tocIndex:15},{value:"index",paraId:68,tocIndex:15},{value:" \u7D22\u5F15\uFF0C\u53EF\u6839\u636E\u7D22\u5F15\u91CD\u65B0\u6392\u5E8F",paraId:68,tocIndex:15},{value:`(1, AIMessage(content='...', ...))
(2, AIMessage(content='...', ...))
(0, AIMessage(content='...', ...))
`,paraId:69,tocIndex:15},{value:`try:
  response = model.invoke("Hello")
  print(response.content)
except ValueError as e:
  print(f"\u914D\u7F6E\u9519\u8BEF: {e}")
except ConnectionError as e:
  print(f"\u7F51\u7EDC\u9519\u8BEF: {e}")
except Exception as e:
  print(f"\u672A\u77E5\u9519\u8BEF: {e}")
`,paraId:70,tocIndex:16},{value:"profile",paraId:0},{value:"\u53EF\u4EE5\u83B7\u53D6\u5927\u6A21\u578B\u7684\u914D\u7F6E\u4FE1\u606F\u3002\u91CC\u9762\u662F\u5426\u6709\u5185\u5BB9\uFF0C\u53D6\u51B3\u4E8E ",paraId:71,tocIndex:18},{value:"LangChain",paraId:71,tocIndex:18},{value:" \u5728\u96C6\u6210\u6A21\u578B\u5382\u5546\u7684\u670D\u52A1\u65F6\u662F\u5426\u58F0\u660E\u4E86\u80FD\u529B\u753B\u50CF\u3002",paraId:71,tocIndex:18},{value:`rprint(model.profile)
`,paraId:72,tocIndex:18},{value:"\u8F93\u5165\u5927\u6982\u5982\u4E0B\uFF1A",paraId:73,tocIndex:18},{value:`{
  'max_input_tokens': 128000,
  'max_output_tokens': 16384,
  'text_inputs': True,
  'image_inputs': True,
  'audio_inputs': False,
  'video_inputs': False,
  'text_outputs': True,
  'image_outputs': False,
  'audio_outputs': False,
  'video_outputs': False,
  'reasoning_output': False,
  'tool_calling': True,
  'structured_output': True
}
`,paraId:74,tocIndex:18},{value:"\u521D\u59CB\u5316\u53C2\u6570\u5305\u62EC\u81EA\u8EAB\u5B9A\u4E49\u548C\u4ECE\u7236\u7C7B ",paraId:75,tocIndex:19},{value:"BaseChatModel",paraId:75,tocIndex:19},{value:" \u7EE7\u627F\u7684\u3002\u6211\u4EEC\u53EF\u4EE5\u901A\u8FC7\u5982\u4E0B\u7684\u65B9\u5F0F\u8FDB\u884C\u67E5\u8BE2\u3002",paraId:75,tocIndex:19},{value:`print(ChatOpenAI.model_fields.keys())
`,paraId:76,tocIndex:19},{value:"\u5176\u4E2D\u7531 ",paraId:77,tocIndex:19},{value:"BaseChatModel",paraId:77,tocIndex:19},{value:" \u5B9A\u4E49\u7684\u53C2\u6570\u6709\uFF1A",paraId:77,tocIndex:19},{value:"\u53C2\u6570\u540D",paraId:78,tocIndex:19},{value:"\u8BF4\u660E",paraId:78,tocIndex:19},{value:"name",paraId:78,tocIndex:19},{value:"\u7ED9\u6A21\u578B\u5B9E\u4F8B\u8D77\u4E2A\u540D\u5B57\uFF0C\u7528\u4E8E\u5728 ",paraId:78,tocIndex:19},{value:"Trace",paraId:78,tocIndex:19},{value:"\uFF08\u5982 ",paraId:78,tocIndex:19},{value:"LangSmith",paraId:78,tocIndex:19},{value:"\uFF09\u4E2D\u533A\u5206\u3002",paraId:78,tocIndex:19},{value:"verbose",paraId:78,tocIndex:19},{value:"\u662F\u5426\u6253\u5370\u8BE6\u7EC6\u65E5\u5FD7\u3002",paraId:78,tocIndex:19},{value:"callbacks",paraId:78,tocIndex:19},{value:"\u56DE\u8C03\u5904\u7406\u5668\uFF0C\u7528\u4E8E\u96C6\u6210 ",paraId:78,tocIndex:19},{value:"LangSmith",paraId:78,tocIndex:19},{value:" \u6216\u81EA\u5B9A\u4E49\u76D1\u63A7\u3002",paraId:78,tocIndex:19},{value:"tags",paraId:78,tocIndex:19},{value:" / ",paraId:78,tocIndex:19},{value:"metadata",paraId:78,tocIndex:19},{value:"\u7528\u4E8E\u6807\u8BB0\u8BE5\u5B9E\u4F8B\u7684\u6807\u7B7E\u548C\u5143\u6570\u636E\u3002",paraId:78,tocIndex:19},{value:"cache",paraId:78,tocIndex:19},{value:"\u662F\u5426\u7F13\u5B58\u8BE5\u6A21\u578B\u7684\u8BF7\u6C42\u7ED3\u679C\u3002",paraId:78,tocIndex:19},{value:"rate_limiter",paraId:78,tocIndex:19},{value:"LangChain",paraId:78,tocIndex:19},{value:" \u5185\u90E8\u7684\u9891\u7387\u9650\u5236\u5668\u3002",paraId:78,tocIndex:19},{value:"\u9664\u6B64\u4E4B\u5916\uFF0C\u8FD8\u6709\u4E9B\u9AD8\u7EA7\u4E0E\u7279\u5B9A\u6269\u5C55\u53C2\u6570\u3002\u5176\u4E2D\u9700\u8981\u5173\u6CE8\u7684\u662F ",paraId:79,tocIndex:19},{value:"model_kwargs",paraId:79,tocIndex:19},{value:"\u3001",paraId:79,tocIndex:19},{value:"extra_body",paraId:79,tocIndex:19},{value:" 2 \u4E2A\u53C2\u6570\u3002",paraId:79,tocIndex:19},{value:"model_kwargs",paraId:0},{value:"langchain",paraId:80,tocIndex:20},{value:" \u6CA1\u6709\u76F4\u63A5\u5217\u51FA\u6765\uFF0C\u4F46\u662F\u6A21\u578B\u672C\u8EAB\u652F\u6301\u7684\u53C2\u6570\uFF0C\u53EF\u4EE5\u76F4\u63A5\u58F0\u660E\u5230\u8FD9\u91CC\u8FDB\u884C\u900F\u4F20\u3002",paraId:80,tocIndex:20},{value:`model = init_chat_model(
  model='openai:gpt-6.2-sol',
  api_key=os.getenv('OPENAI_API_KEY'),
  model_kwargs: [
    "tools": [...]
  ]
)
`,paraId:81,tocIndex:20},{value:"extra_body",paraId:0},{value:"\u7528\u4E8E\u5B58\u653E\u6A21\u578B\u5382\u5546\u57FA\u4E8E ",paraId:82,tocIndex:21},{value:"OpenAI API",paraId:82,tocIndex:21},{value:" \u534F\u8BAE\u6269\u5C55\u7684\u5B57\u6BB5\u3002\u5373\u6A21\u578B\u81EA\u5DF1\u7684\u4E2A\u6027\u5316\u7684\u5B57\u6BB5\u3002",paraId:82,tocIndex:21},{value:`model = init_chat_model(
  model='deepseek:deepseek-v4-flash',
  extra_body={"thinking: { "type": "enabled" }"}
)
`,paraId:83,tocIndex:21},{value:"config",paraId:0},{value:"\u5141\u8BB8\u5728\u8C03\u7528\u6A21\u578B\u65F6\uFF0C\u52A8\u6001\u5730\u914D\u7F6E\u548C\u63A7\u5236\u6A21\u578B\u7684\u884C\u4E3A",paraId:84,tocIndex:22},{value:"config",paraId:85,tocIndex:22},{value:" \u4E2D\u652F\u6301\u914D\u7F6E\u7684\u53C2\u6570\u5982\u4E0B\uFF1A",paraId:85,tocIndex:22},{value:"\u914D\u7F6E\u9879",paraId:86,tocIndex:22},{value:"\u7C7B\u578B",paraId:86,tocIndex:22},{value:"\u63CF\u8FF0",paraId:86,tocIndex:22},{value:"run_name",paraId:86,tocIndex:22},{value:"str",paraId:86,tocIndex:22},{value:"\u4E3A\u5F53\u524D\u8FD0\u884C\u8BBE\u7F6E\u4E00\u4E2A\u53EF\u8BFB\u7684\u540D\u79F0\u3002\u5982\u5728 ",paraId:86,tocIndex:22},{value:"LangSmith",paraId:86,tocIndex:22},{value:" \u8FFD\u8E2A\u7CFB\u7EDF\u4E2D\u5FEB\u901F\u5B9A\u4F4D\u548C\u8BC6\u522B\u4E0D\u540C\u7684\u8FD0\u884C\u4EFB\u52A1\u3002",paraId:86,tocIndex:22},{value:"tags",paraId:86,tocIndex:22},{value:"List[str]",paraId:86,tocIndex:22},{value:"\u4E3A\u8FD0\u884C\u8BBE\u7F6E\u6807\u7B7E\uFF0C\u7528\u4E8E\u5206\u7C7B\u548C\u8FC7\u6EE4\u3002\u5982\u5728 ",paraId:86,tocIndex:22},{value:"LangSmith",paraId:86,tocIndex:22},{value:" \u8FFD\u8E2A\u7CFB\u7EDF\u4E2D\u5FEB\u901F\u5B9A\u4F4D\u548C\u8BC6\u522B\u4E0D\u540C\u7684\u8FD0\u884C\u4EFB\u52A1\u3002",paraId:86,tocIndex:22},{value:"callbacks",paraId:86,tocIndex:22},{value:"List[BaseCallbackHandler]",paraId:86,tocIndex:22},{value:"\u8BBE\u7F6E\u56DE\u8C03\u5904\u7406\u5668\uFF0C\u5728\u8FD0\u884C\u7684\u4E0D\u540C\u9636\u6BB5\uFF08\u5F00\u59CB\u3001\u6D41\u8F93\u51FA\u3001\u7ED3\u675F\u7B49\uFF09\u89E6\u53D1\u3002\u4E0E\u4E00\u4E9B\u76D1\u63A7\u5E73\u53F0\uFF08\u5982 ",paraId:86,tocIndex:22},{value:"LangSmith",paraId:86,tocIndex:22},{value:"\uFF09\u96C6\u6210\u8FDB\u884C\u6DF1\u5EA6\u8FFD\u8E2A\u548C\u8C03\u8BD5\u3002",paraId:86,tocIndex:22},{value:"metadata",paraId:86,tocIndex:22},{value:"Dict[str,Any]",paraId:86,tocIndex:22},{value:"\u9644\u52A0\u4EFB\u610F\u7684\u952E\u503C\u5BF9\u5143\u6570\u636E\u3002\u8BB0\u5F55\u672C\u6B21\u8C03\u7528\u7684\u4E1A\u52A1\u4E0A\u4E0B\u6587\uFF0C\u5982 ",paraId:86,tocIndex:22},{value:'{"user_id": "123", "session_id": "abc"}',paraId:86,tocIndex:22},{value:"max_concurrency",paraId:86,tocIndex:22},{value:"int",paraId:86,tocIndex:22},{value:"\u9650\u5236\u5F53\u524D\u53EF\u8FD0\u884C\u5BF9\u8C61\u7684\u6700\u5927\u5E76\u53D1\u8FD0\u884C\u6570",paraId:86,tocIndex:22},{value:"\u3002\u9632\u6B62\u5BF9 ",paraId:86,tocIndex:22},{value:"API",paraId:86,tocIndex:22},{value:" \u63A5\u53E3\u6216\u672C\u5730\u8D44\u6E90\u9020\u6210\u8FC7\u5927\u538B\u529B\uFF0C\u5B9E\u73B0\u7B80\u5355\u7684\u901F\u7387\u9650\u5236\u3002",paraId:86,tocIndex:22},{value:"recursion_limit",paraId:86,tocIndex:22},{value:"int",paraId:86,tocIndex:22},{value:"\u9650\u5236\u8FD0\u884C\u65F6\u9012\u5F52\u8C03\u7528\u7684\u6700\u5927\u6DF1\u5EA6\u3002\u4E3B\u8981\u5728\u590D\u6742\u7684\u5DE5\u4F5C\u6D41\uFF08\u5982 ",paraId:86,tocIndex:22},{value:"Agent",paraId:86,tocIndex:22},{value:" \u6267\u884C\u591A\u6B65\u5DE5\u5177\u8C03\u7528\uFF09\u4E2D\uFF0C\u9632\u6B62\u51FA\u73B0\u65E0\u9650\u9012\u5F52\u5FAA\u73AF\u3002",paraId:86,tocIndex:22},{value:"configurable",paraId:86,tocIndex:22},{value:"Dict[Str,Any]",paraId:86,tocIndex:22},{value:"\u4E00\u4E2A\u4E07\u80FD\u5B57\u5178\uFF0C\u7528\u4E8E\u4F20\u9012\u5176\u4ED6\u53EF\u914D\u7F6E\u53C2\u6570\u3002\u5B9E\u73B0\u66F4\u9AD8\u7EA7\u7684\u52A8\u6001\u884C\u4E3A\uFF0C\u5982\u914D\u7F6E\u53EF\u66FF\u4EE3\u7684\u6A21\u578B\u6216\u7EC4\u4EF6\u3002",paraId:86,tocIndex:22},{value:"config",paraId:87,tocIndex:22},{value:" \u4E2D\u53C2\u6570 ",paraId:87,tocIndex:22},{value:"run_name",paraId:87,tocIndex:22},{value:"\u3001",paraId:87,tocIndex:22},{value:"tags",paraId:87,tocIndex:22},{value:"\u3001",paraId:87,tocIndex:22},{value:"callbacks",paraId:87,tocIndex:22},{value:" \u4E3B\u8981\u7528\u5728 ",paraId:87,tocIndex:22},{value:"LangSmith",paraId:87,tocIndex:22},{value:" \u4E2D\uFF0C\u7528\u4E8E\u8FFD\u8E2A\u3001\u7B5B\u9009\u548C\u8C03\u8BD5\u3002",paraId:87,tocIndex:22},{value:"metadata",paraId:87,tocIndex:22},{value:" \u53EF\u4EE5\u914D\u7F6E\u7528\u6237\u6307\u5B9A\u7684\u4E00\u4E9B\u4FE1\u606F\uFF0C\u5728\u5DE5\u4F5C\u6D41\u5F00\u53D1\u4E2D\uFF0C\u5F53\u6574\u4E2A\u6D41\u7A0B\u88AB\u5305\u88C5\u4E3A ",paraId:87,tocIndex:22},{value:"Runnable",paraId:87,tocIndex:22},{value:" \u94FE\u65F6\uFF0C\u53EF\u4EE5\u5C06\u8FD9\u4E9B\u53C2\u6570\u4F20\u9012\u7ED9\u540E\u7EED\u7684\u94FE\u8282\u70B9\u4F7F\u7528\u3002",paraId:87,tocIndex:22},{value:"configurable",paraId:87,tocIndex:22},{value:" \u4E2D\u53EF\u914D\u7F6E\u7684\u53C2\u6570\u4E0E ",paraId:87,tocIndex:22},{value:"init_chat_model",paraId:87,tocIndex:22},{value:" \u521D\u59CB\u5316\u6A21\u578B\u53C2\u6570\u4E00\u6837\uFF0C\u4E0E\u5728\u521D\u59CB\u5316\u6A21\u578B\u65F6\u8BBE\u7F6E\u7684\u53C2\u6570\uFF08\u5982 ",paraId:87,tocIndex:22},{value:"temperature=0.7",paraId:87,tocIndex:22},{value:`\uFF09\u7684\u5173\u952E\u533A\u522B\u5728\u4E8E\uFF1A
`,paraId:87,tocIndex:22},{value:"init_chat_model",paraId:88,tocIndex:22},{value:" \u521D\u59CB\u5316\u53C2\u6570\uFF1A\u6A21\u578B\u7684",paraId:88,tocIndex:22},{value:"\u9ED8\u8BA4\u8BBE\u7F6E",paraId:88,tocIndex:22},{value:"\uFF0C\u9002\u7528\u4E8E\u8BE5\u6A21\u578B\u5B9E\u4F8B\u7684\u5927\u90E8\u5206\u573A\u666F\u3002",paraId:88,tocIndex:22},{value:"\u8FD0\u884C\u65F6 ",paraId:88,tocIndex:22},{value:"config",paraId:88,tocIndex:22},{value:"\uFF1A",paraId:88,tocIndex:22},{value:"\u5355\u6B21\u8C03\u7528\u7684\u7279\u5B9A\u8BBE\u7F6E",paraId:88,tocIndex:22},{value:"\uFF0C\u4F18\u5148\u7EA7\u66F4\u9AD8\uFF0C\u9488\u5BF9\u672C\u6B21\u8C03\u7528\u8FDB\u884C\u7684\u7279\u6B8A\u8C03\u6574\u3002",paraId:88,tocIndex:22},{value:"\u751F\u6548\u8FD8\u9700\u8981\u5728 ",paraId:88,tocIndex:22},{value:"init_chat_model",paraId:88,tocIndex:22},{value:" \u7684 ",paraId:88,tocIndex:22},{value:"configurable_fields",paraId:88,tocIndex:22},{value:" \u4E2D",paraId:88,tocIndex:22},{value:"\u6307\u5B9A\u53EF\u8C03\u6574\u53C2\u6570",paraId:88,tocIndex:22},{value:"\u3002",paraId:88,tocIndex:22},{value:`# 1. \u521D\u59CB\u5316\u6A21\u578B
model = init_chat_model(
  model="deepseek-v4-flash",
  model_provider="deepseek",
  api_key=DEEPSEEK_API_KEY,
  base_url=DEEPSEEK_BASE_URL,
  temperature=0.2,
  max_tokens=500,
  # \u6307\u5B9A\u53EF\u8C03\u6574\u53C2\u6570
  configurable_fields=("model", "model_provider", "temperature","max_tokens"),
)
# 2. \u51C6\u5907 config \u5B57\u5178
config = {
  "run_name": "langsmith_demo", # \u5728LangSmith\u4E2D\u8FD9\u6B21\u8FD0\u884C\u4F1A\u663E\u793A\u4E3A"langsmith_demo"
  "tags": ["testTag1", "testTag2"], # \u6253\u4E0A\u6807\u7B7E\u4FBF\u4E8E\u5206\u7C7B\u67E5\u627E
  "metadata": {"user_id": "test123"}, # \u8BB0\u5F55\u7528\u6237ID
  "configurable":{
    "model": "deepseek-v4-pro", # \u914D\u7F6E\u6A21\u578B\u53C2\u6570
    "model_provider": "openai", # \u914D\u7F6E\u6A21\u578B\u63D0\u4F9B\u5546\u53C2\u6570
    "temperature": 0.7, # \u914D\u7F6E\u6E29\u5EA6\u53C2\u6570
    "max_tokens": 1000 # \u914D\u7F6E\u6700\u5927\u4EE4\u724C\u6570
  }
}
# 3. \u8C03\u7528\u6A21\u578B\u5E76\u4F20\u5165config
response = model.invoke(
  "1 + 2 = \uFF1F",
  config=config
)
`,paraId:89,tocIndex:22},{value:"\u8FD9\u6837\u8BBE\u7F6E\u540E\uFF0C\u8FD9\u6B21\u8C03\u7528\u8FD4\u56DE\u7684 ",paraId:90,tocIndex:22},{value:"AIMessage",paraId:90,tocIndex:22},{value:" \u4E2D\u7684 ",paraId:90,tocIndex:22},{value:"model_provider",paraId:90,tocIndex:22},{value:" \u548C ",paraId:90,tocIndex:22},{value:"model_name",paraId:90,tocIndex:22},{value:" \u5C31\u4EE5 ",paraId:90,tocIndex:22},{value:"config",paraId:90,tocIndex:22},{value:" \u4E2D\u8BBE\u7F6E\u7684\u4E3A\u51C6\u3002",paraId:90,tocIndex:22}];e.d(a,["texts",0,d])})}]);
