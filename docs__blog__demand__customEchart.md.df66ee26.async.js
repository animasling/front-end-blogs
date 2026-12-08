"use strict";(self.webpackChunkanima=self.webpackChunkanima||[]).push([[3960],{25402:(function(o,a,t){t.r(a);var s=t(83754),r=t(68411),u=t(72700),h=t(86077),m=t(49944),d=t(21477),x=t(4198),v=t(46867),i=t(87926),l=t(20045),_=t(96540),n=t(7175),e=t(74848);function c(){return(0,e.jsx)(i.LO,{children:(0,e.jsx)(_.Suspense,{fallback:(0,e.jsx)(l.A,{}),children:(0,e.jsx)(e.Fragment,{children:(0,e.jsxs)("div",{className:"markdown",children:[(0,e.jsxs)("h3",{id:"\u9700\u6C42",children:[(0,e.jsx)("a",{"aria-hidden":"true",tabIndex:"-1",href:"#\u9700\u6C42",children:(0,e.jsx)("span",{className:"icon icon-link"})}),"\u9700\u6C42"]}),(0,e.jsxs)("p",{children:[n.texts[0].value,(0,e.jsx)("code",{children:n.texts[1].value}),n.texts[2].value]}),(0,e.jsxs)("ol",{children:[(0,e.jsx)("li",{children:n.texts[3].value}),(0,e.jsx)("li",{children:n.texts[4].value}),(0,e.jsxs)("li",{children:[n.texts[5].value,(0,e.jsx)("strong",{children:n.texts[6].value}),n.texts[7].value]})]}),(0,e.jsxs)("p",{children:[n.texts[8].value,(0,e.jsx)("code",{children:n.texts[9].value}),n.texts[10].value,(0,e.jsx)("code",{children:n.texts[11].value}),n.texts[12].value,(0,e.jsx)("code",{children:n.texts[13].value}),n.texts[14].value,(0,e.jsx)("code",{children:n.texts[15].value}),n.texts[16].value,(0,e.jsx)("code",{children:n.texts[17].value}),n.texts[18].value]}),(0,e.jsxs)("h3",{id:"\u5B9E\u73B0\u4EE3\u7801",children:[(0,e.jsx)("a",{"aria-hidden":"true",tabIndex:"-1",href:"#\u5B9E\u73B0\u4EE3\u7801",children:(0,e.jsx)("span",{className:"icon icon-link"})}),"\u5B9E\u73B0\u4EE3\u7801"]}),(0,e.jsx)(d.A,{lang:"js",children:n.texts[19].value})]})})})})}a.default=c}),7175:(function(o,a,t){t.r(a);const s=[{value:"\u7528",paraId:0,tocIndex:0},{value:"echart",paraId:0,tocIndex:0},{value:"\u5B9E\u73B0\u4E00\u4E2A\u9636\u6BB5\u8F6C\u6362\u7387\uFF0C\u4EA7\u54C1\u8981\u6C42",paraId:0,tocIndex:0},{value:"\u6240\u6709\u9636\u6BB5\u7684\u56FE\u5F62\u90FD\u662F\u4E00\u4E2A\u5012\u68AF\u5F62\uFF0C\u8FD9\u6837\u6709\u4E00\u4E2A\u5411\u4E0B\u7684\u8D8B\u52BF\u3002",paraId:1,tocIndex:0},{value:"\u6BCF\u4E2A\u68AF\u5F62\u4E0A\u6709\u9636\u6BB5\u7684\u8F6C\u6362\u7387\u6570\u636E\uFF0C\u4E14\u53F3\u8FB9\u6709\u5BF9\u5E94\u7684\u9636\u6BB5\u6807\u8BC6\uFF0C\u548C\u6BCF\u4E2A\u68AF\u5F62\u5BF9\u9F50\u3002",paraId:1,tocIndex:0},{value:"\u5373\u4F7F\u6570\u636E\u4E3A",paraId:1,tocIndex:0},{value:"0",paraId:1,tocIndex:0},{value:"\uFF0C\u68AF\u5F62\u7684\u5BBD\u5EA6\u4E5F\u8981\u6709\uFF0C\u65B9\u4FBF\u663E\u793A\u4E0A\u9762\u7684\u8F6C\u6362\u7387\u6570\u636E\u3002",paraId:1,tocIndex:0},{value:"\u7ECF\u8FC7\u8BC4\u4F30\uFF0C\u51B3\u5B9A\u4F7F\u7528",paraId:2,tocIndex:0},{value:"echart",paraId:2,tocIndex:0},{value:"\u7684",paraId:2,tocIndex:0},{value:"series",paraId:2,tocIndex:0},{value:" \u91CC\u7684 ",paraId:2,tocIndex:0},{value:"custom",paraId:2,tocIndex:0},{value:"\u81EA\u5B9A\u4E49\u56FE\u5F62\u6765\u5B9E\u73B0\u8FD9\u4E2A\u9700\u6C42\uFF0C\u4E0B\u9762\u662F",paraId:2,tocIndex:0},{value:"echart",paraId:2,tocIndex:0},{value:" \u7684",paraId:2,tocIndex:0},{value:"option",paraId:2,tocIndex:0},{value:" \u7684\u914D\u7F6E\u3002",paraId:2,tocIndex:0},{value:`import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

const CustomEchart = () => {
  const chartRef = useRef(null);

  const data = [...]; // \u6570\u636E

  const colorList = [...]; // \u989C\u8272\u5217\u8868

  const getChartOption = (data, width) => {
    return {
      tooltip: {
        trigger: 'item',
        formatter: '{a} <br/>{b}: {c} ({d}%)',
        textStyle: {
          fontSize: 14,
        }
      },
      xAxis: {
        show: false,
        min: 0,
        max: 100
      },
      yAxis: {
        show: false,
        type: 'category',
        data: []
      },
      series: [
        {
          type: 'custom',
          minSize: '50%',
          renderItem: (params, api) => {
            const idx = params.dataIndex;
            const name = data.find((_, index) => index === idx)?.stageName;
            const value = api.value(0);
            const barWidth = api.size([value, 0])[0];
            const barHeight = 45; // \u68AF\u5F62\u7684\u9AD8\u5EA6
            const gap = 15; // \u68AF\u5F62\u4E4B\u95F4\u7684\u95F4\u8DDD
            const moveX = 50; // \u68AF\u5F62\u5411\u5DE6\u79FB\u52A8\u7684\u8DDD\u79BB
            const baseY = 50 + idx * (barHeight + gap); // \u68AF\u5F62\u7684\u57FA\u7840Y\u5750\u6807

            // \u63A7\u5236\u68AF\u5F62\u7684\u4E0A\u4E0B\u5BBD\u5EA6
            const topWidth = barWidth * 0.7 + 30; //  + 30 \u662F\u4E3A\u4E86\u9632\u6B62\u68AF\u5F62\u592A\u7A84\uFF0C\u5BFC\u81F4\u8F6C\u6362\u7387\u6570\u636E\u65E0\u6CD5\u663E\u793A
            const bottomWidth = barWidth * 0.8;

            const centerX = api.coord([50, 10])[0];
            const topLeftX = centerX - topWidth / 2 - moveX;
            const topRightX = centerX + topWidth / 2 - moveX;
            const bottomLeftX = centerX - bottomWidth / 2 - moveX;
            const bottomRightX = centerX + bottomWidth / 2 - moveX;

            return {
              type: 'group',
              children:[
                {
                  type: 'polygon',
                  shape: {
                    points: [
                      [topLeftX, baseY],
                      [topRightX, baseY],
                      [bottomRightX, baseY + barHeight],
                      [bottomLeftX, baseY + barHeight]
                    ]
                  },
                  style: api.style({
                    fill: api.visual('color'),
                    opacity: 0.9
                  }),
                  emphasis: {
                    style: { opacity: 1 }
                  }
                },
                {
                  type: 'circle',
                  style: {
                    cx: width - 120,
                    cy: baseY + barHeight / 2,
                    r: 3
                  },
                  style: {
                    fill: api.visual('color'),
                    stroke: api.visual('color'),
                    lineWidth: 2
                  },
                  emphasis: {
                    style: { opacity: 1 }
                  }
                },
                {
                  type: 'text',
                  style: {
                    text: name,
                    x: width - 110,
                    y: baseY + barHeight / 2 + 2,
                    textAlign: 'left',
                    textVerticalAlign: 'middle',
                    fill: '#7D8696',
                    fontSize: 13,
                  }
                }
              ]
            }
          },
          encode: { x: 0 },
          data: data.map((item, index) => ({
            value: item.stageRate,
            name: item.stageName,
            itemStyle: {
              color: colorList[index]
            }
          })),
          label: {
            show: true,
            position: 'inside',
            formatter: ({ value }) => \`\${value}%\`,
            color: '#fff',
            fontSize: 14,
            fontWeight: 'bold',
          }
        }
      ]
    }
  }

  useEffect(() => {
    const chart = echarts.init(chartRef.current);
    width = chart.getWidth();  
    chart.setOption(getChartOption(data, width));

    const handleResize = async () => {
      await chart.resize();
      const width = chart.getWidth();
      chart.setOption(getChartOption(data, width));
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.dispose();
    };
  }, [data]);

  return <div ref={chartRef} style={{ width: '600px', height: '400px' }} />;
};

export default CustomEchart;
`,paraId:3,tocIndex:1}];t.d(a,["texts",0,s])})}]);
