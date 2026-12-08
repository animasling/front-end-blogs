"use strict";(self.webpackChunkanima=self.webpackChunkanima||[]).push([[9066],{44729:(function(d,a,e){e.r(a);const n=[{value:"\u5982\u679C\u4F60\u4E3B\u8981\u5199 ",paraId:0},{value:"TypeScript",paraId:0},{value:"\uFF0C\u8BFB ",paraId:0},{value:"Java",paraId:0},{value:" \u4E1A\u52A1\u4EE3\u7801\u65F6\uFF0C\u53EF\u4EE5\u4ECE\u719F\u6089\u7684\u6570\u636E\u6D41\u5165\u624B\uFF1A\u5B9A\u4E49\u6570\u636E\u7C7B\u578B\u3001\u7B5B\u9009\u5217\u8868\u3001\u518D\u628A\u7ED3\u679C\u4EA4\u7ED9\u754C\u9762\u3002\u4EFB\u52A1\u76F8\u4F3C\uFF0C\u7C7B\u578B\u3001\u65B9\u6CD5\u548C\u96C6\u5408\u7684\u5199\u6CD5\u5374\u6709\u533A\u522B\uFF0C\u5BF9\u8C61\u3001\u7A7A\u503C\u548C\u5F02\u5E38\u4E5F\u6709\u5404\u81EA\u7684\u5904\u7406\u89C4\u5219\u3002",paraId:0},{value:"\u672C\u6587\u4EE5 ",paraId:1},{value:"JDK 17",paraId:1},{value:" \u4E3A\u57FA\u7EBF\uFF0C\u4ECB\u7ECD\u9605\u8BFB ",paraId:1},{value:"Java",paraId:1},{value:" \u670D\u52A1\u7AEF\u4EE3\u7801\u548C\u7F16\u5199\u5E38\u89C1\u4E1A\u52A1\u903B\u8F91\u65F6\u4F1A\u9047\u5230\u7684\u8BED\u6CD5\u3002\u793A\u4F8B\u91CC\u7684 ",paraId:1},{value:"Stream",paraId:1},{value:" \u548C\u96C6\u5408\u5904\u7406\u4E5F\u4F1A\u4E0E\u524D\u7AEF\u5E38\u89C1\u7684\u6570\u7EC4\u64CD\u4F5C\u4F5C\u5BF9\u7167\u3002",paraId:1},{value:"Java \u5B98\u65B9\u5B66\u4E60\u6307\u5357",paraId:1},{value:"JVM",paraId:2,tocIndex:0},{value:" \u8D1F\u8D23\u8FD0\u884C\u7F16\u8BD1\u540E\u7684\u5B57\u8282\u7801\u3002",paraId:2,tocIndex:0},{value:"JDK",paraId:2,tocIndex:0},{value:" \u662F\u5F00\u53D1\u5957\u4EF6\uFF0C\u5305\u542B\u7F16\u8BD1\u5668 ",paraId:2,tocIndex:0},{value:"javac",paraId:2,tocIndex:0},{value:" \u548C\u8FD0\u884C\u7A0B\u5E8F\u6240\u9700\u7684\u5DE5\u5177\u3002\u5F00\u53D1\u65F6\u5B89\u88C5 ",paraId:2,tocIndex:0},{value:"JDK",paraId:2,tocIndex:0},{value:" \u5373\u53EF\u3002",paraId:2,tocIndex:0},{value:"JRE",paraId:2,tocIndex:0},{value:" \u6307 Java \u8FD0\u884C\u73AF\u5883\u3002\u4E00\u4E9B\u53D1\u884C\u5546\u4F1A\u5355\u72EC\u63D0\u4F9B\u8FD0\u884C\u65F6\uFF1B\u5F00\u53D1\u901A\u5E38\u5B89\u88C5 ",paraId:2,tocIndex:0},{value:"JDK",paraId:2,tocIndex:0},{value:"\uFF0C\u5176\u4E2D\u5305\u542B\u8FD0\u884C\u7A0B\u5E8F\u6240\u9700\u7684\u73AF\u5883\u548C\u5F00\u53D1\u5DE5\u5177\u3002",paraId:2,tocIndex:0},{value:"Java",paraId:3,tocIndex:0},{value:" \u6E90\u6587\u4EF6\u5148\u7F16\u8BD1\u6210\u5B57\u8282\u7801\uFF0C\u518D\u7531 ",paraId:3,tocIndex:0},{value:"JVM",paraId:3,tocIndex:0},{value:" \u8FD0\u884C\u3002\u4FDD\u5B58\u4EE5\u4E0B\u4EE3\u7801\u4E3A ",paraId:3,tocIndex:0},{value:"HelloWorld.java",paraId:3,tocIndex:0},{value:"\u3002\u6587\u4EF6\u4E2D ",paraId:3,tocIndex:0},{value:"public",paraId:3,tocIndex:0},{value:" \u9876\u5C42\u7C7B\u7684\u540D\u79F0\u9700\u8981\u4E0E\u6587\u4EF6\u540D\u4E00\u81F4\u3002",paraId:3,tocIndex:0},{value:`public class HelloWorld {
    public static void main(String[] args) {
        String name = args.length > 0 ? args[0] : "Java";
        System.out.println("\u4F60\u597D\uFF0C" + name);
    }
}
`,paraId:4,tocIndex:0},{value:`javac --release 17 HelloWorld.java
java HelloWorld \u524D\u7AEF\u5DE5\u7A0B\u5E08
`,paraId:5,tocIndex:0},{value:"javac",paraId:6,tocIndex:0},{value:" \u4F1A\u751F\u6210 ",paraId:6,tocIndex:0},{value:"HelloWorld.class",paraId:6,tocIndex:0},{value:"\uFF0C",paraId:6,tocIndex:0},{value:"java HelloWorld",paraId:6,tocIndex:0},{value:" \u542F\u52A8\u7A0B\u5E8F\u5E76\u8C03\u7528 ",paraId:6,tocIndex:0},{value:"main",paraId:6,tocIndex:0},{value:"\u3002",paraId:6,tocIndex:0},{value:"args",paraId:6,tocIndex:0},{value:" \u662F\u547D\u4EE4\u884C\u53C2\u6570\u6570\u7EC4\u3002\u4E0A\u9762\u7684\u7A0B\u5E8F\u8F93\u51FA ",paraId:6,tocIndex:0},{value:"\u4F60\u597D\uFF0C\u524D\u7AEF\u5DE5\u7A0B\u5E08",paraId:6,tocIndex:0},{value:"\u3002",paraId:6,tocIndex:0},{value:"Java",paraId:6,tocIndex:0},{value:" \u8BED\u53E5\u901A\u5E38\u4EE5\u5206\u53F7\u7ED3\u675F\uFF0C\u4EE3\u7801\u5757\u7528\u82B1\u62EC\u53F7\u8868\u793A\u3002",paraId:6,tocIndex:0},{value:"\u53D8\u91CF\u58F0\u660E\u65F6\u9700\u8981\u6307\u5B9A\u7C7B\u578B\u3002\u5C40\u90E8\u53D8\u91CF\u4E5F\u53EF\u4EE5\u5199\u6210 ",paraId:7,tocIndex:1},{value:"var",paraId:7,tocIndex:1},{value:"\uFF0C\u7531\u7F16\u8BD1\u5668\u6839\u636E\u521D\u59CB\u503C\u63A8\u65AD\u7C7B\u578B\u3002\u63A8\u65AD\u4E4B\u540E\u7C7B\u578B\u56FA\u5B9A\uFF0C\u4E0D\u4F1A\u50CF ",paraId:7,tocIndex:1},{value:"JavaScript",paraId:7,tocIndex:1},{value:" \u90A3\u6837\u628A\u540C\u4E00\u4E2A\u53D8\u91CF\u6539\u6210\u53E6\u4E00\u79CD\u7C7B\u578B\u3002",paraId:7,tocIndex:1},{value:"\u7C7B\u578B",paraId:8,tocIndex:1},{value:"\u5927\u81F4\u5BF9\u5E94\u7684 TypeScript \u7C7B\u578B",paraId:8,tocIndex:1},{value:"\u7528\u9014",paraId:8,tocIndex:1},{value:"byte",paraId:8,tocIndex:1},{value:"\u3001",paraId:8,tocIndex:1},{value:"short",paraId:8,tocIndex:1},{value:"\u3001",paraId:8,tocIndex:1},{value:"int",paraId:8,tocIndex:1},{value:"\u3001",paraId:8,tocIndex:1},{value:"long",paraId:8,tocIndex:1},{value:"number",paraId:8,tocIndex:1},{value:"\u4E0D\u540C\u8303\u56F4\u7684\u6574\u6570\u3002\u4E00\u822C\u4E1A\u52A1\u8BA1\u6570\u7528 ",paraId:8,tocIndex:1},{value:"int",paraId:8,tocIndex:1},{value:"\uFF0C\u8F83\u5927\u7684\u7F16\u53F7\u5E38\u7528 ",paraId:8,tocIndex:1},{value:"long",paraId:8,tocIndex:1},{value:"\u3002",paraId:8,tocIndex:1},{value:"float",paraId:8,tocIndex:1},{value:"\u3001",paraId:8,tocIndex:1},{value:"double",paraId:8,tocIndex:1},{value:"number",paraId:8,tocIndex:1},{value:"\u8FD1\u4F3C\u6D6E\u70B9\u6570\uFF0C\u666E\u901A\u8BA1\u7B97\u901A\u5E38\u4F7F\u7528 ",paraId:8,tocIndex:1},{value:"double",paraId:8,tocIndex:1},{value:"\u3002",paraId:8,tocIndex:1},{value:"char",paraId:8,tocIndex:1},{value:"\u5355\u4E2A UTF-16 \u4EE3\u7801\u5355\u5143",paraId:8,tocIndex:1},{value:"\u5355\u5F15\u53F7\u5B57\u7B26\uFF0C\u4F8B\u5982 ",paraId:8,tocIndex:1},{value:"'A'",paraId:8,tocIndex:1},{value:"\u3002",paraId:8,tocIndex:1},{value:"boolean",paraId:8,tocIndex:1},{value:"boolean",paraId:8,tocIndex:1},{value:"true",paraId:8,tocIndex:1},{value:" \u6216 ",paraId:8,tocIndex:1},{value:"false",paraId:8,tocIndex:1},{value:"\u3002\u6761\u4EF6\u8868\u8FBE\u5F0F\u5FC5\u987B\u660E\u786E\u4EA7\u751F\u5E03\u5C14\u503C\u3002",paraId:8,tocIndex:1},{value:"String",paraId:8,tocIndex:1},{value:"string",paraId:8,tocIndex:1},{value:"\u5B57\u7B26\u4E32\u3002\u5B83\u662F\u5BF9\u8C61\uFF0C\u4E5F\u662F\u5F15\u7528\u7C7B\u578B\u3002",paraId:8,tocIndex:1},{value:`int count = 3;
long userId = 3_000_000_000L;
double ratio = 0.75;
boolean enabled = true;
char grade = 'A';
String title = "\u5B66\u4E60 Java";
var pageSize = 20;

final int MAX_PAGE_SIZE = 100;
`,paraId:9,tocIndex:1},{value:"final",paraId:10,tocIndex:1},{value:" \u53D8\u91CF\u53EA\u80FD\u8D4B\u503C\u4E00\u6B21\u3002\u5982\u679C\u5B83\u4FDD\u5B58\u7684\u662F\u5BF9\u8C61\u5F15\u7528\uFF0C\u53EA\u662F\u5F15\u7528\u4E0D\u80FD\u91CD\u65B0\u6307\u5411\u5176\u4ED6\u5BF9\u8C61\uFF0C\u5BF9\u8C61\u5185\u5BB9\u662F\u5426\u53EF\u53D8\u8FD8\u8981\u770B\u5BF9\u8C61\u672C\u8EAB\u3002",paraId:10,tocIndex:1},{value:"int",paraId:11,tocIndex:2},{value:" \u76F4\u63A5\u4FDD\u5B58\u6574\u6570\u503C\uFF0C",paraId:11,tocIndex:2},{value:"Integer",paraId:11,tocIndex:2},{value:" \u662F\u5BF9\u5E94\u7684\u5F15\u7528\u7C7B\u578B\u3002\u96C6\u5408\u7684\u6CDB\u578B\u53C2\u6570\u4E0D\u80FD\u4F7F\u7528\u57FA\u672C\u7C7B\u578B\uFF0C\u56E0\u6B64\u6574\u6570\u5217\u8868\u5199\u6210 ",paraId:11,tocIndex:2},{value:"List<Integer>",paraId:11,tocIndex:2},{value:"\u3002",paraId:11,tocIndex:2},{value:"Java",paraId:11,tocIndex:2},{value:" \u4F1A\u5728\u57FA\u672C\u7C7B\u578B\u548C\u5305\u88C5\u7C7B\u578B\u4E4B\u95F4\u81EA\u52A8\u88C5\u7BB1\u3001\u62C6\u7BB1\u3002",paraId:11,tocIndex:2},{value:`int count = 3;
Integer boxedCount = count; // \u81EA\u52A8\u88C5\u7BB1
int rawCount = boxedCount;  // \u81EA\u52A8\u62C6\u7BB1

Integer maybeCount = null;
// int value = maybeCount;  // \u81EA\u52A8\u62C6\u7BB1 null \u4F1A\u629B\u51FA NullPointerException
`,paraId:12,tocIndex:2},{value:"\u96C6\u5408\u4E2D\u7684\u5305\u88C5\u5BF9\u8C61\u53EF\u80FD\u662F ",paraId:13,tocIndex:2},{value:"null",paraId:13,tocIndex:2},{value:"\u3002\u8BFB\u53D6\u540E\u5E94\u5148\u68C0\u67E5\u7A7A\u503C\uFF0C\u518D\u8D4B\u7ED9\u57FA\u672C\u7C7B\u578B\u3002",paraId:13,tocIndex:2},{value:"\u8F83\u5C0F\u8303\u56F4\u7684\u6570\u503C\u53EF\u4EE5\u81EA\u52A8\u8F6C\u6362\u4E3A\u8F83\u5927\u8303\u56F4\u7684\u6570\u503C\uFF0C\u4F8B\u5982 ",paraId:14,tocIndex:3},{value:"int",paraId:14,tocIndex:3},{value:" \u8F6C\u6210 ",paraId:14,tocIndex:3},{value:"long",paraId:14,tocIndex:3},{value:"\u3002\u4ECE ",paraId:14,tocIndex:3},{value:"double",paraId:14,tocIndex:3},{value:" \u8F6C\u6210 ",paraId:14,tocIndex:3},{value:"int",paraId:14,tocIndex:3},{value:" \u9700\u8981\u663E\u5F0F\u5F3A\u5236\u8F6C\u6362\uFF0C\u5C0F\u6570\u90E8\u5206\u4F1A\u88AB\u622A\u65AD\u3002",paraId:14,tocIndex:3},{value:`int count = 20;
long total = count;

double price = 19.99;
int truncated = (int) price; // 19
`,paraId:15,tocIndex:3},{value:"\u6574\u6570\u76F8\u9664\u4F1A\u622A\u53BB\u5C0F\u6570\u90E8\u5206\uFF0C",paraId:16,tocIndex:3},{value:"5 / 2",paraId:16,tocIndex:3},{value:" \u7684\u7ED3\u679C\u662F ",paraId:16,tocIndex:3},{value:"2",paraId:16,tocIndex:3},{value:"\uFF0C\u800C ",paraId:16,tocIndex:3},{value:"5 / 2.0",paraId:16,tocIndex:3},{value:" \u624D\u4F1A\u5F97\u5230 ",paraId:16,tocIndex:3},{value:"2.5",paraId:16,tocIndex:3},{value:"\u3002\u91D1\u989D\u4E0D\u8981\u7528 ",paraId:16,tocIndex:3},{value:"double",paraId:16,tocIndex:3},{value:" \u76F4\u63A5\u8FDB\u884C\u7CBE\u786E\u8BA1\u7B97\uFF0C\u4F7F\u7528 ",paraId:16,tocIndex:3},{value:"BigDecimal",paraId:16,tocIndex:3},{value:" \u5E76\u4ECE\u5341\u8FDB\u5236\u5B57\u7B26\u4E32\u6784\u9020\uFF0C\u907F\u514D\u5148\u5F15\u5165\u6D6E\u70B9\u8BEF\u5DEE\u3002",paraId:16,tocIndex:3},{value:"BigDecimal",paraId:16,tocIndex:3},{value:" API",paraId:16,tocIndex:3},{value:"String",paraId:17,tocIndex:4},{value:" \u662F\u4E0D\u53EF\u53D8\u5BF9\u8C61\u3002",paraId:17,tocIndex:4},{value:"replace",paraId:17,tocIndex:4},{value:"\u3001",paraId:17,tocIndex:4},{value:"strip",paraId:17,tocIndex:4},{value:" \u7B49\u65B9\u6CD5\u8FD4\u56DE\u65B0\u5B57\u7B26\u4E32\uFF0C\u4E0D\u4F1A\u539F\u5730\u4FEE\u6539\u539F\u53D8\u91CF\u3002",paraId:17,tocIndex:4},{value:`String title = "  \u5B66\u4E60 Java  ";
String cleanTitle = title.strip();
String upperTitle = cleanTitle.toUpperCase();

int length = cleanTitle.length();
boolean hasJava = cleanTitle.contains("Java");
String[] words = cleanTitle.split(" ");
`,paraId:18,tocIndex:4},{value:"\u5BF9\u8C61\u6BD4\u8F83\u65F6\uFF0C",paraId:19,tocIndex:4},{value:"==",paraId:19,tocIndex:4},{value:" \u68C0\u67E5\u4E24\u4E2A\u5F15\u7528\u662F\u5426\u6307\u5411\u540C\u4E00\u4E2A\u5BF9\u8C61\u3002\u901A\u5E38\u6BD4\u8F83\u5185\u5BB9\u8981\u7528 ",paraId:19,tocIndex:4},{value:"equals()",paraId:19,tocIndex:4},{value:"\u3002\u8C03\u7528\u5B57\u7B26\u4E32\u65B9\u6CD5\u524D\uFF0C\u8981\u8003\u8651\u53D8\u91CF\u662F\u5426\u53EF\u80FD\u4E3A ",paraId:19,tocIndex:4},{value:"null",paraId:19,tocIndex:4},{value:"\u3002",paraId:19,tocIndex:4},{value:`String status = "DONE";

boolean isDone = "DONE".equals(status);
boolean hasStatus = status != null && !status.isBlank();
`,paraId:20,tocIndex:4},{value:"\u5DE6\u8FB9\u4E3A ",paraId:21,tocIndex:4},{value:"false",paraId:21,tocIndex:4},{value:" \u65F6\uFF0C",paraId:21,tocIndex:4},{value:"&&",paraId:21,tocIndex:4},{value:" \u4E0D\u4F1A\u8BA1\u7B97\u53F3\u8FB9\uFF0C\u6240\u4EE5\u53EF\u4EE5\u628A\u7A7A\u503C\u68C0\u67E5\u653E\u5728\u524D\u9762\u3002\u5B57\u7B26\u4E32\u53D8\u91CF\u4E3A ",paraId:21,tocIndex:4},{value:"null",paraId:21,tocIndex:4},{value:" \u65F6\uFF0C\u5BF9\u5B83\u8C03\u7528 ",paraId:21,tocIndex:4},{value:'status.equals("DONE")',paraId:21,tocIndex:4},{value:" \u4F1A\u629B\u51FA ",paraId:21,tocIndex:4},{value:"NullPointerException",paraId:21,tocIndex:4},{value:"\u3002",paraId:21,tocIndex:4},{value:"\u91CD\u590D\u62FC\u63A5\u5B57\u7B26\u4E32\uFF0C\u4F8B\u5982\u5728\u5FAA\u73AF\u4E2D\u751F\u6210\u4E00\u6BB5\u5185\u5BB9\u65F6\uFF0C\u53EF\u4EE5\u7528 ",paraId:22,tocIndex:4},{value:"StringBuilder",paraId:22,tocIndex:4},{value:"\uFF1A",paraId:22,tocIndex:4},{value:`StringBuilder message = new StringBuilder();
message.append("\u4EFB\u52A1\uFF1A");
message.append(title);
message.append("\uFF08");
message.append(status);
message.append("\uFF09");

String result = message.toString();
`,paraId:23,tocIndex:4},{value:"\u5E38\u89C1\u5B57\u7B26\u4E32\u65B9\u6CD5\u8FD8\u6709 ",paraId:24,tocIndex:4},{value:"substring()",paraId:24,tocIndex:4},{value:"\u3001",paraId:24,tocIndex:4},{value:"indexOf()",paraId:24,tocIndex:4},{value:"\u3001",paraId:24,tocIndex:4},{value:"replace()",paraId:24,tocIndex:4},{value:"\u3001",paraId:24,tocIndex:4},{value:"startsWith()",paraId:24,tocIndex:4},{value:" \u548C ",paraId:24,tocIndex:4},{value:"strip()",paraId:24,tocIndex:4},{value:"\u3002",paraId:24,tocIndex:4},{value:"String.length()",paraId:24,tocIndex:4},{value:" \u8FD4\u56DE UTF-16 \u4EE3\u7801\u5355\u5143\u7684\u6570\u91CF\uFF0C\u5904\u7406\u8868\u60C5\u7B49\u8865\u5145\u5B57\u7B26\u65F6\u4E0D\u4E00\u5B9A\u7B49\u4E8E\u7528\u6237\u770B\u5230\u7684\u5B57\u7B26\u4E2A\u6570\u3002",paraId:24,tocIndex:4},{value:"\u5E38\u89C1\u7B97\u672F\u3001\u6BD4\u8F83\u548C\u903B\u8F91\u8FD0\u7B97\u7B26\u4E0E ",paraId:25,tocIndex:5},{value:"JavaScript",paraId:25,tocIndex:5},{value:" \u5927\u4F53\u76F8\u540C\uFF0C\u5305\u62EC ",paraId:25,tocIndex:5},{value:"+",paraId:25,tocIndex:5},{value:"\u3001",paraId:25,tocIndex:5},{value:"-",paraId:25,tocIndex:5},{value:"\u3001",paraId:25,tocIndex:5},{value:"*",paraId:25,tocIndex:5},{value:"\u3001",paraId:25,tocIndex:5},{value:"/",paraId:25,tocIndex:5},{value:"\u3001",paraId:25,tocIndex:5},{value:"%",paraId:25,tocIndex:5},{value:"\u3001",paraId:25,tocIndex:5},{value:"==",paraId:25,tocIndex:5},{value:"\u3001",paraId:25,tocIndex:5},{value:"!=",paraId:25,tocIndex:5},{value:"\u3001",paraId:25,tocIndex:5},{value:">",paraId:25,tocIndex:5},{value:"\u3001",paraId:25,tocIndex:5},{value:"&&",paraId:25,tocIndex:5},{value:"\u3001",paraId:25,tocIndex:5},{value:"||",paraId:25,tocIndex:5},{value:" \u548C ",paraId:25,tocIndex:5},{value:"!",paraId:25,tocIndex:5},{value:"\u3002",paraId:25,tocIndex:5},{value:"int",paraId:25,tocIndex:5},{value:" \u4F7F\u7528 ",paraId:25,tocIndex:5},{value:"/",paraId:25,tocIndex:5},{value:" \u65F6\u4F1A\u622A\u53BB\u5C0F\u6570\u90E8\u5206\u3002",paraId:25,tocIndex:5},{value:"if / else if / else",paraId:26,tocIndex:6},{value:" \u7528\u4E8E\u6761\u4EF6\u5206\u652F\u3002\u6761\u4EF6\u4E2D\u7684\u6BCF\u4E2A\u5224\u65AD\u90FD\u9700\u8981\u8FD4\u56DE ",paraId:26,tocIndex:6},{value:"boolean",paraId:26,tocIndex:6},{value:"\u3002",paraId:26,tocIndex:6},{value:`int score = 85;

if (score >= 90) {
    System.out.println("\u4F18\u79C0");
} else if (score >= 60) {
    System.out.println("\u901A\u8FC7");
} else {
    System.out.println("\u9700\u8981\u8865\u8003");
}
`,paraId:27,tocIndex:6},{value:"\u540C\u4E00\u4E2A\u503C\u5BF9\u5E94\u591A\u4E2A\u7ED3\u679C\u65F6\uFF0C\u53EF\u4EE5\u7528 ",paraId:28,tocIndex:6},{value:"switch",paraId:28,tocIndex:6},{value:"\u3002",paraId:28,tocIndex:6},{value:"Java 17",paraId:28,tocIndex:6},{value:" \u652F\u6301\u628A ",paraId:28,tocIndex:6},{value:"switch",paraId:28,tocIndex:6},{value:" \u4F5C\u4E3A\u8868\u8FBE\u5F0F\u5E76\u8FD4\u56DE\u7ED3\u679C\uFF1A",paraId:28,tocIndex:6},{value:`String label = switch (status) {
    case "TODO" -> "\u5F85\u529E";
    case "DONE" -> "\u5DF2\u5B8C\u6210";
    default -> "\u672A\u77E5\u72B6\u6001";
};
`,paraId:29,tocIndex:6},{value:"for",paraId:30,tocIndex:7},{value:" \u9002\u5408\u9700\u8981\u7D22\u5F15\u7684\u5FAA\u73AF\uFF0C",paraId:30,tocIndex:7},{value:"while",paraId:30,tocIndex:7},{value:" \u5728\u6761\u4EF6\u6EE1\u8DB3\u65F6\u91CD\u590D\u6267\u884C\uFF0C\u589E\u5F3A ",paraId:30,tocIndex:7},{value:"for",paraId:30,tocIndex:7},{value:" \u9002\u5408\u9010\u4E2A\u8BFB\u53D6\u6570\u7EC4\u6216\u96C6\u5408\uFF0C\u4E0E ",paraId:30,tocIndex:7},{value:"JavaScript",paraId:30,tocIndex:7},{value:" \u7684 ",paraId:30,tocIndex:7},{value:"for...of",paraId:30,tocIndex:7},{value:" \u7528\u9014\u63A5\u8FD1\u3002",paraId:30,tocIndex:7},{value:`for (int i = 0; i < 3; i++) {
    System.out.println(i);
}

while (count > 0) {
    count--;
}

for (String item : items) {
    System.out.println(item);
}
`,paraId:31,tocIndex:7},{value:"break",paraId:32,tocIndex:7},{value:" \u9000\u51FA\u5F53\u524D\u5FAA\u73AF\uFF0C",paraId:32,tocIndex:7},{value:"continue",paraId:32,tocIndex:7},{value:" \u8DF3\u8FC7\u5F53\u524D\u8F6E\u3002\u904D\u5386\u96C6\u5408\u65F6\uFF0C\u4F18\u5148\u7528\u589E\u5F3A ",paraId:32,tocIndex:7},{value:"for",paraId:32,tocIndex:7},{value:" \u6216\u540E\u9762\u4ECB\u7ECD\u7684 ",paraId:32,tocIndex:7},{value:"Stream",paraId:32,tocIndex:7},{value:"\uFF0C\u907F\u514D\u4E0D\u5FC5\u8981\u7684\u7D22\u5F15\u64CD\u4F5C\u3002",paraId:32,tocIndex:7},{value:"\u6570\u7EC4\u957F\u5EA6\u56FA\u5B9A\uFF0C\u7D22\u5F15\u4ECE 0 \u5F00\u59CB\u3002\u6570\u7EC4\u7C7B\u578B\u5199\u6210 ",paraId:33,tocIndex:8},{value:"\u5143\u7D20\u7C7B\u578B[]",paraId:33,tocIndex:8},{value:"\uFF0C\u901A\u8FC7 ",paraId:33,tocIndex:8},{value:"length",paraId:33,tocIndex:8},{value:" \u5C5E\u6027\u8BFB\u53D6\u957F\u5EA6\u3002",paraId:33,tocIndex:8},{value:`String[] names = {"\u5C0F\u6797", "\u5C0F\u5468", "\u5C0F\u9648"};
String first = names[0];
int size = names.length;

for (String name : names) {
    System.out.println(name);
}
`,paraId:34,tocIndex:8},{value:"int[] values = new int[3]",paraId:35,tocIndex:8},{value:" \u4F1A\u521B\u5EFA\u957F\u5EA6\u4E3A 3 \u7684\u6570\u7EC4\uFF0C\u5143\u7D20\u9ED8\u8BA4\u503C\u662F ",paraId:35,tocIndex:8},{value:"0",paraId:35,tocIndex:8},{value:"\u3002\u5F15\u7528\u7C7B\u578B\u6570\u7EC4\u7684\u9ED8\u8BA4\u5143\u7D20\u662F ",paraId:35,tocIndex:8},{value:"null",paraId:35,tocIndex:8},{value:"\u3002\u8BBF\u95EE\u8D8A\u754C\u7D22\u5F15\u4F1A\u629B\u51FA ",paraId:35,tocIndex:8},{value:"ArrayIndexOutOfBoundsException",paraId:35,tocIndex:8},{value:"\u3002",paraId:35,tocIndex:8},{value:"\u4E8C\u7EF4\u6570\u7EC4\u662F\u6570\u7EC4\u4E2D\u7684\u6570\u7EC4\uFF0C\u6BCF\u4E00\u884C\u53EF\u4EE5\u6709\u4E0D\u540C\u7684\u957F\u5EA6\u3002",paraId:36,tocIndex:8},{value:`int[][] matrix = {
    {1, 2, 3},
    {4, 5, 6}
};

for (int[] row : matrix) {
    for (int value : row) {
        System.out.print(value + " ");
    }
    System.out.println();
}
`,paraId:37,tocIndex:8},{value:"Java",paraId:38,tocIndex:9},{value:" \u7684\u51FD\u6570\u901A\u5E38\u5B9A\u4E49\u5728\u7C7B\u6216 ",paraId:38,tocIndex:9},{value:"record",paraId:38,tocIndex:9},{value:" \u4E2D\uFF0C\u79F0\u4E3A\u65B9\u6CD5\u3002\u65B9\u6CD5\u7B7E\u540D\u5305\u542B\u8FD4\u56DE\u7C7B\u578B\u3001\u540D\u79F0\u548C\u53C2\u6570\u7C7B\u578B\u3002\u6CA1\u6709\u8FD4\u56DE\u503C\u65F6\u5199 ",paraId:38,tocIndex:9},{value:"void",paraId:38,tocIndex:9},{value:"\u3002",paraId:38,tocIndex:9},{value:`static int add(int left, int right) {
    return left + right;
}

static void printGreeting(String name) {
    System.out.println("\u4F60\u597D\uFF0C" + name);
}
`,paraId:39,tocIndex:9},{value:"\u540C\u4E00\u4E2A\u7C7B\u4E2D\u53EF\u4EE5\u5B9A\u4E49\u591A\u4E2A\u540C\u540D\u65B9\u6CD5\uFF0C\u53EA\u8981\u53C2\u6570\u5217\u8868\u4E0D\u540C\uFF0C\u8FD9\u53EB",paraId:40,tocIndex:9},{value:"\u65B9\u6CD5\u91CD\u8F7D",paraId:40,tocIndex:9},{value:"\u3002\u53EA\u6539\u8FD4\u56DE\u7C7B\u578B\u4E0D\u7B97\u91CD\u8F7D\u3002",paraId:40,tocIndex:9},{value:`static int add(int left, int right) {
    return left + right;
}

static double add(double left, double right) {
    return left + right;
}
`,paraId:41,tocIndex:9},{value:"static",paraId:42,tocIndex:9},{value:" \u65B9\u6CD5\u5C5E\u4E8E\u7C7B\uFF0C\u4E0D\u9700\u8981\u5148\u521B\u5EFA\u5BF9\u8C61\u3002\u666E\u901A\u5B9E\u4F8B\u65B9\u6CD5\u901A\u8FC7\u5BF9\u8C61\u8C03\u7528\uFF0C\u53EF\u4EE5\u8BBF\u95EE\u8BE5\u5BF9\u8C61\u7684\u5B57\u6BB5\u3002",paraId:42,tocIndex:9},{value:"\u4E0E ",paraId:43,tocIndex:9},{value:"JavaScript",paraId:43,tocIndex:9},{value:" \u4E0D\u540C\uFF0C",paraId:43,tocIndex:9},{value:"Java",paraId:43,tocIndex:9},{value:" \u53C2\u6570\u4E00\u5F8B\u6309\u503C\u4F20\u9012\uFF1A\u57FA\u672C\u7C7B\u578B\u590D\u5236\u6570\u503C\uFF0C\u5BF9\u8C61\u53C2\u6570\u590D\u5236\u5F15\u7528\u7684\u503C\u3002\u56E0\u6B64\uFF0C\u65B9\u6CD5\u53EF\u4EE5\u901A\u8FC7\u53C2\u6570\u5F15\u7528\u4FEE\u6539\u5BF9\u8C61\u5185\u5BB9\uFF0C\u4F46\u4E0D\u80FD\u8BA9\u8C03\u7528\u65B9\u7684\u53D8\u91CF\u91CD\u65B0\u6307\u5411\u53E6\u4E00\u4E2A\u5BF9\u8C61\u3002",paraId:43,tocIndex:9},{value:"\u7C7B\u63CF\u8FF0\u5BF9\u8C61\u5177\u6709\u7684\u5B57\u6BB5\u548C\u884C\u4E3A\u3002\u6784\u9020\u65B9\u6CD5\u4E0E\u7C7B\u540C\u540D\uFF0C\u6CA1\u6709\u8FD4\u56DE\u7C7B\u578B\uFF0C\u521B\u5EFA\u5BF9\u8C61\u65F6\u8C03\u7528\u3002",paraId:44,tocIndex:10},{value:`public class Task {
    private final String title;
    private boolean done;

    public Task(String title) {
        this.title = title;
    }

    public String getTitle() {
        return title;
    }

    public boolean isDone() {
        return done;
    }

    public void complete() {
        this.done = true;
    }
}
`,paraId:45,tocIndex:10},{value:'new Task("\u5B66\u4E60 Java")',paraId:46,tocIndex:10},{value:" \u521B\u5EFA\u5BF9\u8C61\u3002\u5B57\u6BB5\u7528 ",paraId:46,tocIndex:10},{value:"private",paraId:46,tocIndex:10},{value:" \u9690\u85CF\u5185\u90E8\u72B6\u6001\uFF0C\u901A\u8FC7\u516C\u5F00\u65B9\u6CD5\u63D0\u4F9B\u53EF\u63A7\u7684\u8BFB\u5199\u65B9\u5F0F\u3002",paraId:46,tocIndex:10},{value:"this.title = title",paraId:46,tocIndex:10},{value:" \u5DE6\u4FA7\u662F\u5BF9\u8C61\u5B57\u6BB5\uFF0C\u53F3\u4FA7\u662F\u6784\u9020\u53C2\u6570\u3002",paraId:46,tocIndex:10},{value:"\u5E38\u89C1\u8BBF\u95EE\u4FEE\u9970\u7B26\u5305\u62EC ",paraId:47,tocIndex:10},{value:"public",paraId:47,tocIndex:10},{value:"\uFF08\u516C\u5F00\uFF09\u3001",paraId:47,tocIndex:10},{value:"protected",paraId:47,tocIndex:10},{value:"\uFF08\u540C\u5305\u548C\u7B26\u5408\u7EE7\u627F\u8BBF\u95EE\u89C4\u5219\u7684\u5B50\u7C7B\uFF09\u3001",paraId:47,tocIndex:10},{value:"private",paraId:47,tocIndex:10},{value:"\uFF08\u5F53\u524D\u7C7B\u5185\u90E8\uFF09\uFF0C\u4EE5\u53CA\u6CA1\u6709\u4FEE\u9970\u7B26\u65F6\u7684\u5305\u5185\u53EF\u89C1\u3002",paraId:47,tocIndex:10},{value:"static",paraId:48,tocIndex:11},{value:" \u5B57\u6BB5\u5C5E\u4E8E\u7C7B\uFF0C\u6240\u6709\u5B9E\u4F8B\u5171\u4EAB\u3002",paraId:48,tocIndex:11},{value:"final",paraId:48,tocIndex:11},{value:" \u53D8\u91CF\u53EA\u80FD\u8D4B\u503C\u4E00\u6B21\u3002\u5B9A\u4E49\u5E38\u91CF\u65F6\u901A\u5E38\u7EC4\u5408\u4F7F\u7528 ",paraId:48,tocIndex:11},{value:"static final",paraId:48,tocIndex:11},{value:"\uFF1A",paraId:48,tocIndex:11},{value:`public class TaskLimits {
    public static final int MAX_TITLE_LENGTH = 120;
}
`,paraId:49,tocIndex:11},{value:"final",paraId:50,tocIndex:11},{value:" \u8FD8\u53EF\u4EE5\u4FEE\u9970\u65B9\u6CD5\uFF08\u4E0D\u5141\u8BB8\u5B50\u7C7B\u8986\u76D6\uFF09\u548C\u7C7B\uFF08\u4E0D\u5141\u8BB8\u7EE7\u627F\uFF09\u3002",paraId:50,tocIndex:11},{value:"\u5B50\u7C7B\u7528 ",paraId:51,tocIndex:12},{value:"extends",paraId:51,tocIndex:12},{value:" \u7EE7\u627F\u4E00\u4E2A\u7236\u7C7B\uFF0C",paraId:51,tocIndex:12},{value:"Java",paraId:51,tocIndex:12},{value:" \u7C7B\u53EA\u80FD\u76F4\u63A5\u7EE7\u627F\u4E00\u4E2A\u7C7B\u3002\u5B50\u7C7B\u91CD\u5199\u65B9\u6CD5\u65F6\u7528 ",paraId:51,tocIndex:12},{value:"@Override",paraId:51,tocIndex:12},{value:"\uFF0C\u8BA9\u7F16\u8BD1\u5668\u68C0\u67E5\u7B7E\u540D\u3002",paraId:51,tocIndex:12},{value:"super",paraId:51,tocIndex:12},{value:" \u7528\u4E8E\u8C03\u7528\u7236\u7C7B\u7684\u6784\u9020\u65B9\u6CD5\u6216\u5B9E\u73B0\u3002",paraId:51,tocIndex:12},{value:`class Notification {
    public void send(String message) {
        System.out.println(message);
    }
}

class EmailNotification extends Notification {
    @Override
    public void send(String message) {
        System.out.println("\u90AE\u4EF6\uFF1A" + message);
    }
}
`,paraId:52,tocIndex:12},{value:"interface",paraId:53,tocIndex:12},{value:" \u5B9A\u4E49\u4E00\u7EC4\u80FD\u529B\u6216\u8C03\u7528\u7EA6\u5B9A\uFF0C\u4E00\u4E2A\u7C7B\u53EF\u4EE5\u5B9E\u73B0\u591A\u4E2A\u63A5\u53E3\u3002\u58F0\u660E\u63A5\u53E3\u7C7B\u578B\u7684\u53D8\u91CF\uFF0C\u518D\u8D4B\u7ED9\u5177\u4F53\u5B9E\u73B0\u7C7B\uFF0C\u8FD0\u884C\u65F6\u4F1A\u8C03\u7528\u5BF9\u8C61\u81EA\u5DF1\u7684\u5B9E\u73B0\uFF0C\u8FD9\u5C31\u662F\u591A\u6001\u3002",paraId:53,tocIndex:12},{value:`interface Exportable {
    String export();
}

class CsvReport implements Exportable {
    @Override
    public String export() {
        return "id,title";
    }
}

Exportable report = new CsvReport();
String content = report.export();
`,paraId:54,tocIndex:12},{value:"\u62BD\u8C61\u7C7B\u53EF\u4EE5\u4FDD\u5B58\u5171\u4EAB\u5B57\u6BB5\u548C\u90E8\u5206\u5B9E\u73B0\uFF0C\u4E0D\u80FD\u76F4\u63A5\u521B\u5EFA\u5BF9\u8C61\u3002\u63A5\u53E3\u9002\u5408\u5B9A\u4E49\u53EF\u66FF\u6362\u7684\u80FD\u529B\u3002\u6309\u5B9E\u9645\u9700\u8981\u9009\u62E9\u62BD\u8C61\uFF0C\u4E0D\u5FC5\u6BCF\u4E2A\u7C7B\u90FD\u914D\u4E00\u4E2A\u63A5\u53E3\u3002",paraId:55,tocIndex:12},{value:"enum",paraId:56,tocIndex:13},{value:" \u8868\u793A\u4E00\u7EC4\u56FA\u5B9A\u9009\u9879\uFF0C\u4F8B\u5982\u4EFB\u52A1\u72B6\u6001\u3002",paraId:56,tocIndex:13},{value:"record",paraId:56,tocIndex:13},{value:" \u9002\u5408\u5B57\u6BB5\u56FA\u5B9A\u7684\u6570\u636E\u5BF9\u8C61\uFF0C\u6BD4\u5982\u63A5\u53E3\u54CD\u5E94\u3002",paraId:56,tocIndex:13},{value:`enum TaskStatus {
    TODO,
    DONE
}

record TaskView(long id, String title, TaskStatus status) {}
`,paraId:57,tocIndex:13},{value:"record",paraId:58,tocIndex:13},{value:" \u7684\u8BBF\u95EE\u5668\u76F4\u63A5\u7528\u5B57\u6BB5\u540D\u52A0\u62EC\u53F7\u8C03\u7528\uFF0C\u4F8B\u5982 ",paraId:58,tocIndex:13},{value:"view.title()",paraId:58,tocIndex:13},{value:"\uFF0C\u4E0D\u662F JavaBean \u7684 ",paraId:58,tocIndex:13},{value:"getTitle()",paraId:58,tocIndex:13},{value:"\u3002\u5B83\u4F1A\u751F\u6210\u6784\u9020\u65B9\u6CD5\u3001\u8BBF\u95EE\u5668\u3001\u76F8\u7B49\u6BD4\u8F83\u548C ",paraId:58,tocIndex:13},{value:"toString()",paraId:58,tocIndex:13},{value:"\u3002\u5B83\u662F\u6D45\u5C42\u4E0D\u53EF\u53D8\uFF0C\u82E5\u5B57\u6BB5\u5F15\u7528\u4E00\u4E2A\u53EF\u53D8\u96C6\u5408\uFF0C\u8BE5\u96C6\u5408\u672C\u8EAB\u4ECD\u53EF\u80FD\u53D8\u5316\u3002",paraId:58,tocIndex:13},{value:"Java \u7C7B\u4E0E\u5BF9\u8C61\u6307\u5357",paraId:58,tocIndex:13},{value:"\u5F02\u5E38\u8868\u793A\u64CD\u4F5C\u65E0\u6CD5\u6309\u6B63\u5E38\u8DEF\u5F84\u5B8C\u6210\u3002\u5E38\u89C1\u7684\u5F02\u5E38\u5206\u7C7B\uFF1A",paraId:59,tocIndex:14},{value:"Error",paraId:60,tocIndex:14},{value:" \u901A\u5E38\u8868\u793A\u8FD0\u884C\u73AF\u5883\u6216\u8D44\u6E90\u5C42\u9762\u7684\u4E25\u91CD\u95EE\u9898\uFF0C\u4E1A\u52A1\u4EE3\u7801\u4E00\u822C\u4E0D\u5C1D\u8BD5\u6062\u590D\u3002",paraId:60,tocIndex:14},{value:"\u53D7\u68C0\u5F02\u5E38",paraId:60,tocIndex:14},{value:"\u7531\u7F16\u8BD1\u5668\u8981\u6C42\u6355\u83B7\u6216\u58F0\u660E\uFF0C\u4F8B\u5982 ",paraId:60,tocIndex:14},{value:"IOException",paraId:60,tocIndex:14},{value:"\u3002",paraId:60,tocIndex:14},{value:"\u975E\u53D7\u68C0\u5F02\u5E38",paraId:60,tocIndex:14},{value:"\u662F ",paraId:60,tocIndex:14},{value:"RuntimeException",paraId:60,tocIndex:14},{value:" \u53CA\u5176\u5B50\u7C7B\uFF0C\u4F8B\u5982\u53C2\u6570\u9519\u8BEF\u3001\u7A7A\u6307\u9488\u6216\u6570\u7EC4\u8D8A\u754C\u3002",paraId:60,tocIndex:14},{value:"throw",paraId:61,tocIndex:14},{value:" \u5728\u4EE3\u7801\u4E2D\u629B\u51FA\u5F02\u5E38\uFF0C",paraId:61,tocIndex:14},{value:"throws",paraId:61,tocIndex:14},{value:" \u5199\u5728\u65B9\u6CD5\u58F0\u660E\u4E0A\uFF0C\u8868\u793A\u5F02\u5E38\u53EF\u80FD\u4EA4\u7ED9\u8C03\u7528\u65B9\u5904\u7406\u3002",paraId:61,tocIndex:14},{value:`static int parsePage(String raw) {
    try {
        int page = Integer.parseInt(raw);
        if (page < 1) {
            throw new IllegalArgumentException("\u9875\u7801\u5FC5\u987B\u5927\u4E8E 0");
        }
        return page;
    } catch (NumberFormatException error) {
        throw new IllegalArgumentException("\u9875\u7801\u5FC5\u987B\u662F\u6574\u6570", error);
    }
}
`,paraId:62,tocIndex:14},{value:"\u6709\u591A\u4E2A ",paraId:63,tocIndex:14},{value:"catch",paraId:63,tocIndex:14},{value:" \u65F6\uFF0C\u5148\u6355\u83B7\u5177\u4F53\u7684\u5B50\u7C7B\uFF0C\u518D\u6355\u83B7\u66F4\u5BBD\u6CDB\u7684\u7236\u7C7B\u3002\u4E0D\u8981\u6355\u83B7\u5F02\u5E38\u540E\u9759\u9ED8\u5FFD\u7565\uFF0C\u5426\u5219\u8C03\u7528\u65B9\u4F1A\u8BEF\u4EE5\u4E3A\u64CD\u4F5C\u6210\u529F\u3002",paraId:63,tocIndex:14},{value:"\u6587\u4EF6\u3001\u7F51\u7EDC\u8FDE\u63A5\u7B49\u8D44\u6E90\u653E\u8FDB ",paraId:64,tocIndex:14},{value:"try-with-resources",paraId:64,tocIndex:14},{value:"\uFF0C\u79BB\u5F00\u4EE3\u7801\u5757\u65F6\u4F1A\u81EA\u52A8\u5173\u95ED\uFF1A",paraId:64,tocIndex:14},{value:`static String readFirstLine(Path path) throws IOException {
    try (var reader = Files.newBufferedReader(path)) {
        return reader.readLine();
    }
}
`,paraId:65,tocIndex:14},{value:"\u5E38\u89C1\u8F6C\u6362\u65B9\u6CD5\u5305\u62EC ",paraId:66,tocIndex:16},{value:'Integer.parseInt("123")',paraId:66,tocIndex:16},{value:"\u3001",paraId:66,tocIndex:16},{value:'Double.parseDouble("3.14")',paraId:66,tocIndex:16},{value:" \u548C ",paraId:66,tocIndex:16},{value:"String.valueOf(123)",paraId:66,tocIndex:16},{value:"\u3002\u5305\u88C5\u7C7B\u5305\u62EC ",paraId:66,tocIndex:16},{value:"Integer",paraId:66,tocIndex:16},{value:"\u3001",paraId:66,tocIndex:16},{value:"Long",paraId:66,tocIndex:16},{value:"\u3001",paraId:66,tocIndex:16},{value:"Double",paraId:66,tocIndex:16},{value:" \u548C ",paraId:66,tocIndex:16},{value:"Boolean",paraId:66,tocIndex:16},{value:"\u3002\u96C6\u5408\u6CDB\u578B\u4F7F\u7528\u5305\u88C5\u7C7B\uFF0C\u56E0\u4E3A\u6CDB\u578B\u4E0D\u80FD\u4F7F\u7528 ",paraId:66,tocIndex:16},{value:"int",paraId:66,tocIndex:16},{value:" \u7B49\u57FA\u672C\u7C7B\u578B\u3002",paraId:66,tocIndex:16},{value:"\u5E38\u7528\u7684\u4E0D\u53EF\u53D8\u65E5\u671F\u65F6\u95F4\u7C7B\u578B\u5728 ",paraId:67,tocIndex:17},{value:"java.time",paraId:67,tocIndex:17},{value:" \u5305\uFF1A",paraId:67,tocIndex:17},{value:"\u7C7B\u578B",paraId:68,tocIndex:17},{value:"\u8868\u793A\u4EC0\u4E48",paraId:68,tocIndex:17},{value:"LocalDate",paraId:68,tocIndex:17},{value:"\u6CA1\u6709\u65F6\u533A\u7684\u65E5\u671F\u3002",paraId:68,tocIndex:17},{value:"LocalTime",paraId:68,tocIndex:17},{value:"\u6CA1\u6709\u65F6\u533A\u7684\u65F6\u95F4\u3002",paraId:68,tocIndex:17},{value:"LocalDateTime",paraId:68,tocIndex:17},{value:"\u6CA1\u6709\u65F6\u533A\u7684\u65E5\u671F\u4E0E\u65F6\u95F4\u3002",paraId:68,tocIndex:17},{value:"Instant",paraId:68,tocIndex:17},{value:"\u65F6\u95F4\u8F74\u4E0A\u7684\u65F6\u95F4\u70B9\uFF0C\u5E38\u7528\u4E8E\u5B58\u50A8\u548C\u8DE8\u7CFB\u7EDF\u4F20\u9012\u3002",paraId:68,tocIndex:17},{value:"ZonedDateTime",paraId:68,tocIndex:17},{value:"\u5E26\u65F6\u533A\u89C4\u5219\u7684\u65E5\u671F\u4E0E\u65F6\u95F4\u3002",paraId:68,tocIndex:17},{value:`import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

LocalDateTime now = LocalDateTime.now();
DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm");
String formatted = now.format(formatter);
`,paraId:69,tocIndex:17},{value:"LocalDateTime",paraId:70,tocIndex:17},{value:" \u4E0D\u5305\u542B\u65F6\u533A\u3002\u5904\u7406\u7528\u6237\u6240\u5728\u5730\u7684\u9884\u7EA6\u65F6\u95F4\u65F6\uFF0C\u5E94\u660E\u786E\u4E1A\u52A1\u65F6\u533A\uFF0C\u800C\u4E0D\u662F\u628A\u672C\u5730\u65F6\u95F4\u5F53\u6210\u5168\u7403\u552F\u4E00\u7684\u65F6\u95F4\u70B9\u3002",paraId:70,tocIndex:17},{value:"Optional<T>",paraId:71,tocIndex:18},{value:" \u8868\u793A\u67D0\u4E2A\u7ED3\u679C\u53EF\u80FD\u4E0D\u5B58\u5728\u3002\u5E38\u89C1\u65B9\u6CD5\u6709 ",paraId:71,tocIndex:18},{value:"orElse",paraId:71,tocIndex:18},{value:"\u3001",paraId:71,tocIndex:18},{value:"orElseGet",paraId:71,tocIndex:18},{value:" \u548C ",paraId:71,tocIndex:18},{value:"ifPresent",paraId:71,tocIndex:18},{value:"\u3002\u9664\u975E\u5DF2\u7ECF\u786E\u8BA4\u5B58\u5728\u503C\uFF0C\u4E0D\u8981\u76F4\u63A5\u8C03\u7528 ",paraId:71,tocIndex:18},{value:"get()",paraId:71,tocIndex:18},{value:"\u3002",paraId:71,tocIndex:18},{value:`Optional<String> maybeName = Optional.ofNullable(name);
String displayName = maybeName.orElse("\u533F\u540D");
`,paraId:72,tocIndex:18},{value:"\u65E5\u5E38\u5F00\u53D1\u4E3B\u8981\u4F7F\u7528 ",paraId:73,tocIndex:19},{value:"List",paraId:73,tocIndex:19},{value:"\u3001",paraId:73,tocIndex:19},{value:"Set",paraId:73,tocIndex:19},{value:" \u548C ",paraId:73,tocIndex:19},{value:"Map",paraId:73,tocIndex:19},{value:"\uFF1A",paraId:73,tocIndex:19},{value:"\u63A5\u53E3",paraId:74,tocIndex:19},{value:"\u9002\u5408\u7684\u6570\u636E",paraId:74,tocIndex:19},{value:"\u5E38\u89C1\u5B9E\u73B0",paraId:74,tocIndex:19},{value:"List<E>",paraId:74,tocIndex:19},{value:"\u6709\u5E8F\u3001\u5141\u8BB8\u91CD\u590D\u7684\u5143\u7D20\u3002",paraId:74,tocIndex:19},{value:"ArrayList<E>",paraId:74,tocIndex:19},{value:"Set<E>",paraId:74,tocIndex:19},{value:"\u4E0D\u4FDD\u7559\u91CD\u590D\u5143\u7D20\u3002",paraId:74,tocIndex:19},{value:"HashSet<E>",paraId:74,tocIndex:19},{value:"\u3001",paraId:74,tocIndex:19},{value:"LinkedHashSet<E>",paraId:74,tocIndex:19},{value:"Map<K, V>",paraId:74,tocIndex:19},{value:"\u952E\u503C\u5BF9\uFF0C\u952E\u4E0D\u80FD\u91CD\u590D\u3002",paraId:74,tocIndex:19},{value:"HashMap<K, V>",paraId:74,tocIndex:19},{value:"\u3001",paraId:74,tocIndex:19},{value:"LinkedHashMap<K, V>",paraId:74,tocIndex:19},{value:"\u53D8\u91CF\u58F0\u660E\u9762\u5411\u63A5\u53E3\uFF0C\u5177\u4F53\u5B9E\u73B0\u6309\u9700\u6C42\u9009\u62E9\uFF1A",paraId:75,tocIndex:19},{value:`List<String> languages = new ArrayList<>();
languages.add("Java");
languages.add("TypeScript");

Set<String> uniqueLanguages = new HashSet<>(languages);

Map<String, Integer> counts = new HashMap<>();
counts.put("Java", 1);
counts.put("TypeScript", 1);

for (Map.Entry<String, Integer> entry : counts.entrySet()) {
    System.out.println(entry.getKey() + ": " + entry.getValue());
}
`,paraId:76,tocIndex:19},{value:"ArrayList",paraId:77,tocIndex:19},{value:" \u662F\u5E38\u89C1\u9ED8\u8BA4\u9009\u62E9\uFF0C\u9002\u5408\u6309\u7D22\u5F15\u8BBF\u95EE\u3002",paraId:77,tocIndex:19},{value:"HashSet",paraId:77,tocIndex:19},{value:" \u548C ",paraId:77,tocIndex:19},{value:"HashMap",paraId:77,tocIndex:19},{value:" \u4E0D\u4FDD\u8BC1\u904D\u5386\u987A\u5E8F\u3002\u9700\u8981\u4FDD\u7559\u63D2\u5165\u987A\u5E8F\u65F6\uFF0C\u9009\u62E9 ",paraId:77,tocIndex:19},{value:"LinkedHashSet",paraId:77,tocIndex:19},{value:" \u6216 ",paraId:77,tocIndex:19},{value:"LinkedHashMap",paraId:77,tocIndex:19},{value:"\u3002",paraId:77,tocIndex:19},{value:"\u4F7F\u7528 ",paraId:77,tocIndex:19},{value:"map.getOrDefault(key, defaultValue)",paraId:77,tocIndex:19},{value:" \u53EF\u4E3A\u7F3A\u5931\u7684\u952E\u63D0\u4F9B\u9ED8\u8BA4\u503C\u3002",paraId:77,tocIndex:19},{value:"\u6CE8\u610F ",paraId:77,tocIndex:19},{value:"List<Integer>.remove(1)",paraId:77,tocIndex:19},{value:" \u4F1A\u6309\u7D22\u5F15\u5220\u7B2C\u4E8C\u9879\u3002\u6309\u503C\u5220\u9664\u53EF\u4EE5\u5199 ",paraId:77,tocIndex:19},{value:"remove(Integer.valueOf(1))",paraId:77,tocIndex:19},{value:"\u3002",paraId:77,tocIndex:19},{value:"\u4E0D\u8981\u5047\u8BBE ",paraId:78,tocIndex:19},{value:"LinkedList",paraId:78,tocIndex:19},{value:" \u7684\u4EFB\u610F\u589E\u5220\u90FD\u6BD4 ",paraId:78,tocIndex:19},{value:"ArrayList",paraId:78,tocIndex:19},{value:" \u5FEB\uFF0C\u5B9E\u9645\u8868\u73B0\u53D6\u51B3\u4E8E\u8BBF\u95EE\u65B9\u5F0F\u548C\u6570\u636E\u89C4\u6A21\u3002",paraId:78,tocIndex:19},{value:"Java \u96C6\u5408\u6846\u67B6\u6307\u5357",paraId:78,tocIndex:19},{value:"\u6CDB\u578B\u8BA9\u7F16\u8BD1\u5668\u5728\u7F16\u8BD1\u9636\u6BB5\u68C0\u67E5\u5143\u7D20\u7C7B\u578B\u3002",paraId:79,tocIndex:20},{value:"List<String>",paraId:79,tocIndex:20},{value:" \u53D6\u51FA\u5143\u7D20\u65F6\u5DF2\u7ECF\u662F ",paraId:79,tocIndex:20},{value:"String",paraId:79,tocIndex:20},{value:"\uFF0C\u4E0D\u7528\u50CF\u539F\u59CB\u7C7B\u578B\u5217\u8868\u90A3\u6837\u518D\u5F3A\u5236\u8F6C\u6362\u3002",paraId:79,tocIndex:20},{value:`class Box<T> {
    private T value;

    public void set(T value) {
        this.value = value;
    }

    public T get() {
        return value;
    }
}

Box<String> box = new Box<>();
box.set("Java");
String value = box.get();
`,paraId:80,tocIndex:20},{value:"? extends Number",paraId:81,tocIndex:20},{value:" \u8868\u793A\u67D0\u4E2A\u672A\u77E5\u7684 ",paraId:81,tocIndex:20},{value:"Number",paraId:81,tocIndex:20},{value:" \u5B50\u7C7B\u578B\uFF0C\u9002\u5408\u8BFB\u53D6\uFF1B",paraId:81,tocIndex:20},{value:"? super Integer",paraId:81,tocIndex:20},{value:" \u8868\u793A\u67D0\u4E2A ",paraId:81,tocIndex:20},{value:"Integer",paraId:81,tocIndex:20},{value:" \u7236\u7C7B\u578B\uFF0C\u9002\u5408\u5199\u5165\u3002\u8FD9\u4E2A\u89C4\u5219\u79F0\u4E3A ",paraId:81,tocIndex:20},{value:"PECS",paraId:81,tocIndex:20},{value:"\uFF0C\u5373 Producer Extends\u3001Consumer Super\u3002",paraId:81,tocIndex:20},{value:`static double sum(List<? extends Number> values) {
    double total = 0;
    for (Number value : values) {
        total += value.doubleValue();
    }
    return total;
}

static void addDefaults(List<? super Integer> values) {
    values.add(0);
    values.add(1);
}
`,paraId:82,tocIndex:20},{value:"Lambda",paraId:83,tocIndex:21},{value:" \u7528\u4E8E\u5B9E\u73B0\u53EA\u6709\u4E00\u4E2A\u62BD\u8C61\u65B9\u6CD5\u7684\u51FD\u6570\u5F0F\u63A5\u53E3\uFF0C\u5E38\u89C1\u4E8E\u6392\u5E8F\u3001\u8FC7\u6EE4\u548C\u96C6\u5408\u8F6C\u6362\u4E2D\u3002",paraId:83,tocIndex:21},{value:`Predicate<String> hasContent = text -> !text.isBlank();
Function<String, Integer> textLength = String::length;
Consumer<String> print = System.out::println;
`,paraId:84,tocIndex:21},{value:"Predicate<T>",paraId:85,tocIndex:21},{value:" \u63A5\u53D7\u4E00\u4E2A\u503C\uFF0C\u8FD4\u56DE ",paraId:85,tocIndex:21},{value:"boolean",paraId:85,tocIndex:21},{value:"\u3002",paraId:85,tocIndex:21},{value:"Function<T, R>",paraId:85,tocIndex:21},{value:" \u628A ",paraId:85,tocIndex:21},{value:"T",paraId:85,tocIndex:21},{value:" \u8F6C\u6362\u4E3A ",paraId:85,tocIndex:21},{value:"R",paraId:85,tocIndex:21},{value:"\u3002",paraId:85,tocIndex:21},{value:"Consumer<T>",paraId:85,tocIndex:21},{value:" \u63A5\u53D7\u4E00\u4E2A\u503C\uFF0C\u4E0D\u8FD4\u56DE\u7ED3\u679C\u3002",paraId:85,tocIndex:21},{value:"Supplier<T>",paraId:85,tocIndex:21},{value:" \u4E0D\u63A5\u53D7\u53C2\u6570\uFF0C\u63D0\u4F9B\u4E00\u4E2A\u503C\u3002",paraId:85,tocIndex:21},{value:"\u524D\u7AEF\u7ECF\u5E38\u4F7F\u7528\u6570\u7EC4\u7684 ",paraId:86,tocIndex:21},{value:"filter",paraId:86,tocIndex:21},{value:" \u548C ",paraId:86,tocIndex:21},{value:"map",paraId:86,tocIndex:21},{value:"\u3002",paraId:86,tocIndex:21},{value:"Java",paraId:86,tocIndex:21},{value:" \u7684 ",paraId:86,tocIndex:21},{value:"Stream",paraId:86,tocIndex:21},{value:" \u53EF\u4EE5\u6309\u7C7B\u4F3C\u7684\u987A\u5E8F\u7B5B\u9009\u548C\u8F6C\u6362\u96C6\u5408\uFF1A",paraId:86,tocIndex:21},{value:`import java.util.List;

public class TaskDemo {
    enum TaskStatus {
        TODO,
        DONE
    }

    record TaskView(long id, String title, TaskStatus status) {}

    public static void main(String[] args) {
        List<TaskView> tasks = List.of(
            new TaskView(1, "\u5B66\u4E60 Java", TaskStatus.DONE),
            new TaskView(2, "\u7EC3\u4E60\u96C6\u5408", TaskStatus.TODO),
            new TaskView(3, "\u6574\u7406\u7B14\u8BB0", TaskStatus.DONE)
        );

        List<String> completedTitles = tasks.stream()
            .filter(task -> task.status() == TaskStatus.DONE)
            .map(TaskView::title)
            .toList();

        System.out.println(completedTitles);
    }
}
`,paraId:87,tocIndex:21},{value:"filter",paraId:88,tocIndex:21},{value:"\u3001",paraId:88,tocIndex:21},{value:"map",paraId:88,tocIndex:21},{value:" \u662F\u4E2D\u95F4\u64CD\u4F5C\uFF0C\u7EC4\u6210\u5F85\u6267\u884C\u7684\u6D41\u6C34\u7EBF\u3002\u9047\u5230 ",paraId:88,tocIndex:21},{value:"toList",paraId:88,tocIndex:21},{value:"\u3001",paraId:88,tocIndex:21},{value:"count",paraId:88,tocIndex:21},{value:" \u6216 ",paraId:88,tocIndex:21},{value:"forEach",paraId:88,tocIndex:21},{value:" \u7B49\u7EC8\u6B62\u64CD\u4F5C\u540E\uFF0C\u6D41\u6C34\u7EBF\u624D\u5F00\u59CB\u5904\u7406\u3002",paraId:88,tocIndex:21},{value:"Stream",paraId:88,tocIndex:21},{value:" \u4E00\u6B21\u53EA\u80FD\u6D88\u8D39\u4E00\u6B21\uFF0C\u4E0D\u8981\u4FDD\u5B58\u540E\u91CD\u590D\u64CD\u4F5C\u3002\u526F\u4F5C\u7528\u8F83\u591A\u7684\u903B\u8F91\u7528\u5FAA\u73AF\u6216\u4E1A\u52A1\u65B9\u6CD5\u901A\u5E38\u66F4\u6613\u8BFB\u3002",paraId:88,tocIndex:21},{value:"Java Stream API \u6307\u5357",paraId:88,tocIndex:21},{value:"java.nio.file",paraId:89,tocIndex:22},{value:" \u4E2D\u7684 ",paraId:89,tocIndex:22},{value:"Path",paraId:89,tocIndex:22},{value:" \u8868\u793A\u8DEF\u5F84\uFF0C",paraId:89,tocIndex:22},{value:"Files",paraId:89,tocIndex:22},{value:" \u63D0\u4F9B\u5E38\u89C1\u6587\u4EF6\u64CD\u4F5C\u3002\u5C0F\u6587\u4EF6\u53EF\u4EE5\u4E00\u6B21\u8BFB\u5165\uFF0C\u5927\u6587\u4EF6\u5E94\u9010\u884C\u6216\u5206\u5757\u5904\u7406\uFF0C\u907F\u514D\u5168\u90E8\u52A0\u8F7D\u5230\u5185\u5B58\u3002",paraId:89,tocIndex:22},{value:`import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

class TaskFiles {
    static List<String> readLines(Path path) throws IOException {
        return Files.readAllLines(path);
    }

    static void writeLines(Path path, List<String> lines) throws IOException {
        Files.write(path, lines);
    }
}
`,paraId:90,tocIndex:22},{value:"\u6587\u4EF6\u8BFB\u5199\u53EF\u80FD\u5931\u8D25\uFF0C\u56E0\u6B64\u65B9\u6CD5\u58F0\u660E ",paraId:91,tocIndex:22},{value:"throws IOException",paraId:91,tocIndex:22},{value:"\uFF0C\u7531\u8C03\u7528\u65B9\u51B3\u5B9A\u5C55\u793A\u9519\u8BEF\u3001\u91CD\u8BD5\u6216\u7EC8\u6B62\u4EFB\u52A1\u3002\u6587\u672C\u7F16\u7801\u5E94\u9075\u5FAA\u6587\u4EF6\u7EA6\u5B9A\uFF1B\u9879\u76EE\u4E2D\u660E\u786E\u6307\u5B9A ",paraId:91,tocIndex:22},{value:"UTF-8",paraId:91,tocIndex:22},{value:"\uFF0C\u53EF\u4EE5\u907F\u514D\u4E0D\u540C\u64CD\u4F5C\u7CFB\u7EDF\u7684\u9ED8\u8BA4\u7F16\u7801\u9020\u6210\u4E71\u7801\u3002",paraId:91,tocIndex:22},{value:"\u76F4\u63A5\u521B\u5EFA ",paraId:92,tocIndex:23},{value:"Thread",paraId:92,tocIndex:23},{value:" \u9002\u5408\u5C0F\u578B\u6F14\u793A\u3002\u670D\u52A1\u7AEF\u6279\u91CF\u6267\u884C\u4EFB\u52A1\u65F6\uFF0C\u901A\u5E38\u4F7F\u7528\u7EBF\u7A0B\u6C60\u590D\u7528\u7EBF\u7A0B\u3002\u7EBF\u7A0B\u6C60\u8981\u5728\u4EFB\u52A1\u5B8C\u6210\u540E\u5173\u95ED\uFF0C\u8D85\u8FC7\u7B49\u5F85\u65F6\u95F4\u4ECD\u672A\u7ED3\u675F\u65F6\u53EF\u4EE5\u53D1\u51FA\u4E2D\u65AD\u3002",paraId:92,tocIndex:23},{value:`import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;

class TaskRunner {
    static void runTasks() throws InterruptedException {
        ExecutorService executor = Executors.newFixedThreadPool(4);
        try {
            executor.submit(() -> System.out.println("\u5904\u7406\u4EFB\u52A1"));
        } finally {
            executor.shutdown();
            if (!executor.awaitTermination(5, TimeUnit.SECONDS)) {
                executor.shutdownNow();
            }
        }
    }
}
`,paraId:93,tocIndex:23},{value:"\u591A\u4E2A\u7EBF\u7A0B\u540C\u65F6\u4FEE\u6539\u540C\u4E00\u4EFD\u53EF\u53D8\u72B6\u6001\u4F1A\u4EA7\u751F\u7ADE\u6001\u3002\u53EF\u4EE5\u4F7F\u7528\u9501\u6216\u5E76\u53D1\u5BB9\u5668\u4FDD\u62A4\u5171\u4EAB\u72B6\u6001\uFF0C\u4E5F\u53EF\u4EE5\u628A\u64CD\u4F5C\u4E32\u884C\u5316\u3002",paraId:94,tocIndex:23},{value:"volatile",paraId:94,tocIndex:23},{value:" \u4FDD\u8BC1\u53EF\u89C1\u6027\uFF0C\u4F46\u4E0D\u4F1A\u628A ",paraId:94,tocIndex:23},{value:"count++",paraId:94,tocIndex:23},{value:" \u8FD9\u6837\u7684\u590D\u5408\u64CD\u4F5C\u53D8\u6210\u539F\u5B50\u64CD\u4F5C\u3002\u751F\u4EA7\u670D\u52A1\u8FD8\u8981\u6309\u4EFB\u52A1\u91CF\u3001\u961F\u5217\u548C\u62D2\u7EDD\u7B56\u7565\u914D\u7F6E\u7EBF\u7A0B\u6C60\uFF0C\u907F\u514D\u65E0\u9650\u5236\u6392\u961F\u3002",paraId:94,tocIndex:23},{value:"Java 11",paraId:95,tocIndex:24},{value:" \u8D77\uFF0C\u6807\u51C6\u5E93\u5305\u542B ",paraId:95,tocIndex:24},{value:"HttpClient",paraId:95,tocIndex:24},{value:"\u3002\u63A5\u53E3\u8C03\u7528\u65F6\u8981\u5206\u522B\u5904\u7406\u8D85\u65F6\u3001\u7F51\u7EDC\u9519\u8BEF\u548C\u975E\u6210\u529F\u72B6\u6001\u7801\u3002\u4E0B\u9762\u662F\u4E00\u4E2A\u540C\u6B65 ",paraId:95,tocIndex:24},{value:"GET",paraId:95,tocIndex:24},{value:" \u8BF7\u6C42\u793A\u4F8B\uFF1A",paraId:95,tocIndex:24},{value:`import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;

class ApiClient {
    static String get(String url) throws IOException, InterruptedException {
        HttpClient client = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(5))
            .build();

        HttpRequest request = HttpRequest.newBuilder()
            .uri(URI.create(url))
            .timeout(Duration.ofSeconds(10))
            .GET()
            .build();

        HttpResponse<String> response =
            client.send(request, HttpResponse.BodyHandlers.ofString());

        if (response.statusCode() < 200 || response.statusCode() >= 300) {
            throw new IOException("\u8BF7\u6C42\u5931\u8D25\uFF0C\u72B6\u6001\u7801\uFF1A" + response.statusCode());
        }
        return response.body();
    }
}
`,paraId:96,tocIndex:24},{value:"\u548C\u524D\u7AEF ",paraId:97,tocIndex:24},{value:"fetch",paraId:97,tocIndex:24},{value:" \u7C7B\u4F3C\uFF0C\u62FF\u5230\u54CD\u5E94\u5BF9\u8C61\u4E0D\u4EE3\u8868\u63A5\u53E3\u8FD4\u56DE\u4E86\u6210\u529F\u72B6\u6001\u3002\u540C\u6B65\u8BF7\u6C42\u4F1A\u963B\u585E\u5F53\u524D\u7EBF\u7A0B\uFF0C\u670D\u52A1\u7AEF\u9700\u8981\u7ED3\u5408\u8FD0\u884C\u6846\u67B6\u9009\u62E9\u5408\u9002\u7684\u5F02\u6B65\u548C\u8D85\u65F6\u7B56\u7565\u3002",paraId:97,tocIndex:24},{value:"@Override",paraId:98,tocIndex:25},{value:" \u544A\u8BC9\u7F16\u8BD1\u5668\u65B9\u6CD5\u9884\u671F\u91CD\u5199\u7236\u7C7B\u6216\u63A5\u53E3\u7684\u65B9\u6CD5\uFF0C\u7B7E\u540D\u4E0D\u5339\u914D\u65F6\u4F1A\u62A5\u9519\u3002\u5E38\u89C1\u5185\u7F6E\u6CE8\u89E3\u8FD8\u5305\u62EC ",paraId:98,tocIndex:25},{value:"@Deprecated",paraId:98,tocIndex:25},{value:" \u548C ",paraId:98,tocIndex:25},{value:"@SuppressWarnings",paraId:98,tocIndex:25},{value:"\u3002",paraId:98,tocIndex:25},{value:"Spring",paraId:99,tocIndex:25},{value:" \u7B49\u6846\u67B6\u7ECF\u5E38\u4F7F\u7528\u6CE8\u89E3\u63CF\u8FF0\u7EC4\u4EF6\u548C\u914D\u7F6E\uFF0C\u518D\u901A\u8FC7\u53CD\u5C04\u8BFB\u53D6\u8FD9\u4E9B\u4FE1\u606F\u3002\u4E1A\u52A1\u5F00\u53D1\u65E5\u5E38\u4E3B\u8981\u662F\u4F7F\u7528\u6CE8\u89E3\uFF1B\u53CD\u5C04\u80FD\u5728\u8FD0\u884C\u65F6\u67E5\u8BE2\u7C7B\u3001\u5B57\u6BB5\u548C\u65B9\u6CD5\uFF0C\u4F46\u4F1A\u7ED5\u8FC7\u4E00\u90E8\u5206\u7F16\u8BD1\u671F\u7C7B\u578B\u68C0\u67E5\uFF0C\u589E\u52A0\u7EF4\u62A4\u6210\u672C\u3002\u9047\u5230\u6846\u67B6\u542F\u52A8\u6216\u4F9D\u8D56\u6CE8\u5165\u95EE\u9898\u65F6\uFF0C\u7406\u89E3\u53CD\u5C04\u7684\u7528\u9014\u901A\u5E38\u5DF2\u7ECF\u8DB3\u591F\u3002",paraId:99,tocIndex:25},{value:"\u9879\u76EE\u89C4\u6A21\u53D8\u5927\u540E\uFF0C\u6784\u5EFA\u5DE5\u5177\u8D1F\u8D23\u7BA1\u7406\u4F9D\u8D56\u3001\u7F16\u8BD1\u548C\u6D4B\u8BD5\u3002",paraId:100,tocIndex:26},{value:"Maven",paraId:100,tocIndex:26},{value:" \u4F7F\u7528 ",paraId:100,tocIndex:26},{value:"pom.xml",paraId:100,tocIndex:26},{value:" \u63CF\u8FF0\u4F9D\u8D56\u548C\u6784\u5EFA\u914D\u7F6E\uFF0C\u4E0E\u524D\u7AEF\u9879\u76EE\u4E2D\u7684 ",paraId:100,tocIndex:26},{value:"package.json",paraId:100,tocIndex:26},{value:" \u548C\u6784\u5EFA\u811A\u672C\u6709\u76F8\u4F3C\u4E4B\u5904\u3002",paraId:100,tocIndex:26},{value:`java-project/
\u251C\u2500\u2500 pom.xml
\u2514\u2500\u2500 src/
    \u251C\u2500\u2500 main/
    \u2502   \u251C\u2500\u2500 java/
    \u2502   \u2514\u2500\u2500 resources/
    \u2514\u2500\u2500 test/
        \u2514\u2500\u2500 java/
`,paraId:101,tocIndex:26},{value:"\u8BFB\u670D\u52A1\u7AEF\u9879\u76EE\u65F6\uFF0C\u53EF\u4EE5\u5148\u68C0\u67E5 ",paraId:102,tocIndex:26},{value:"pom.xml",paraId:102,tocIndex:26},{value:" \u91CC\u7684\u4F9D\u8D56\u548C ",paraId:102,tocIndex:26},{value:"Java",paraId:102,tocIndex:26},{value:" \u7248\u672C\uFF0C\u518D\u4ECE ",paraId:102,tocIndex:26},{value:"src/main/java",paraId:102,tocIndex:26},{value:" \u627E\u5E94\u7528\u5165\u53E3\u548C\u4E1A\u52A1\u4EE3\u7801\uFF0C\u63A5\u7740\u4ECE ",paraId:102,tocIndex:26},{value:"src/main/resources",paraId:102,tocIndex:26},{value:" \u67E5\u770B\u914D\u7F6E\uFF0C\u6700\u540E\u5230 ",paraId:102,tocIndex:26},{value:"src/test/java",paraId:102,tocIndex:26},{value:" \u627E\u6D4B\u8BD5\u3002",paraId:102,tocIndex:26},{value:"\u4ECE\u8BED\u8A00\u57FA\u7840\u8D70\u5230\u540E\u7AEF\u5F00\u53D1\uFF0C\u53EF\u4EE5\u7EE7\u7EED\u5B66\u4E60 SQL\u3001",paraId:103,tocIndex:26},{value:"JDBC",paraId:103,tocIndex:26},{value:"\u3001",paraId:103,tocIndex:26},{value:"Maven",paraId:103,tocIndex:26},{value:"\u3001\u5355\u5143\u6D4B\u8BD5\u548C ",paraId:103,tocIndex:26},{value:"Spring Boot",paraId:103,tocIndex:26},{value:"\u3002\u5148\u8DDF\u8E2A\u4E00\u6761\u8BF7\u6C42\u5982\u4F55\u7ECF\u8FC7\u63A7\u5236\u5668\u3001\u4E1A\u52A1\u670D\u52A1\u3001\u6570\u636E\u8BBF\u95EE\u5C42\uFF0C\u518D\u5B66\u4E60\u4F9D\u8D56\u6CE8\u5165\u548C\u4E8B\u52A1\u7BA1\u7406\uFF0C\u4F1A\u66F4\u5BB9\u6613\u7406\u89E3\u5B8C\u6574\u7684\u6570\u636E\u6D41\u3002",paraId:103,tocIndex:26},{value:"\u7ED9 ",paraId:104,tocIndex:27},{value:"TaskDemo",paraId:104,tocIndex:27},{value:" \u6DFB\u52A0\u6807\u9898\u5173\u952E\u5B57\u7B5B\u9009\uFF0C\u8FD4\u56DE\u6240\u6709\u5339\u914D\u7684\u5F85\u529E\u3002",paraId:104,tocIndex:27},{value:"\u7EDF\u8BA1\u4E0D\u540C ",paraId:104,tocIndex:27},{value:"TaskStatus",paraId:104,tocIndex:27},{value:" \u7684\u6570\u91CF\uFF0C\u5E76\u7528 ",paraId:104,tocIndex:27},{value:"Map",paraId:104,tocIndex:27},{value:" \u8FD4\u56DE\u7ED3\u679C\u3002",paraId:104,tocIndex:27},{value:"\u7ED9 ",paraId:104,tocIndex:27},{value:"Task",paraId:104,tocIndex:27},{value:" \u6DFB\u52A0\u6807\u9898\u6821\u9A8C\uFF0C\u7A7A\u6807\u9898\u65F6\u629B\u51FA ",paraId:104,tocIndex:27},{value:"IllegalArgumentException",paraId:104,tocIndex:27},{value:"\u3002",paraId:104,tocIndex:27},{value:"\u7528 ",paraId:104,tocIndex:27},{value:"Files",paraId:104,tocIndex:27},{value:" \u4FDD\u5B58\u4EFB\u52A1\u6807\u9898\u5E76\u8BFB\u53D6\u56DE\u6765\uFF0C\u786E\u8BA4 ",paraId:104,tocIndex:27},{value:"UTF-8",paraId:104,tocIndex:27},{value:" \u7F16\u7801\u6B63\u786E\u3002",paraId:104,tocIndex:27},{value:"\u7ED9 ",paraId:104,tocIndex:27},{value:"HttpClient",paraId:104,tocIndex:27},{value:" \u589E\u52A0\u4E00\u4E2A ",paraId:104,tocIndex:27},{value:"POST",paraId:104,tocIndex:27},{value:" \u8BF7\u6C42\uFF0C\u5904\u7406\u8D85\u65F6\u548C\u975E\u6210\u529F\u72B6\u6001\u7801\u3002",paraId:104,tocIndex:27},{value:"\u53C2\u8003\u8D44\u6599\uFF1A",paraId:105,tocIndex:27},{value:"dev.java \u5B98\u65B9\u5B66\u4E60\u6307\u5357",paraId:105,tocIndex:27},{value:"\u3001",paraId:105,tocIndex:27},{value:"Java \u96C6\u5408\u6846\u67B6",paraId:105,tocIndex:27},{value:"\u3001",paraId:105,tocIndex:27},{value:"Java Stream API",paraId:105,tocIndex:27},{value:"\u3001",paraId:105,tocIndex:27},{value:"Java 17 API \u6587\u6863",paraId:105,tocIndex:27},{value:"\u3002",paraId:105,tocIndex:27}];e.d(a,["texts",0,n])})}]);
