"use strict";(self.webpackChunkanima=self.webpackChunkanima||[]).push([[737],{92359:(function(a,d,e){e.r(d);var t=e(83754),c=e(68411),u=e(72700),m=e(86077),x=e(49944),i=e(21477),v=e(4198),h=e(46867),o=e(87926),_=e(20045),r=e(96540),s=e(94466),n=e(74848);function l(){return(0,n.jsx)(o.LO,{children:(0,n.jsx)(r.Suspense,{fallback:(0,n.jsx)(_.A,{}),children:(0,n.jsx)(n.Fragment,{children:(0,n.jsxs)("div",{className:"markdown",children:[(0,n.jsxs)("h3",{id:"\u9700\u6C42",children:[(0,n.jsx)("a",{"aria-hidden":"true",tabIndex:"-1",href:"#\u9700\u6C42",children:(0,n.jsx)("span",{className:"icon icon-link"})}),"\u9700\u6C42"]}),(0,n.jsx)("p",{children:s.texts[0].value}),(0,n.jsxs)("ol",{children:[(0,n.jsx)("li",{children:s.texts[1].value}),(0,n.jsx)("li",{children:s.texts[2].value}),(0,n.jsx)("li",{children:s.texts[3].value})]}),(0,n.jsxs)("p",{children:[s.texts[4].value,(0,n.jsx)("code",{children:s.texts[5].value}),s.texts[6].value]}),(0,n.jsxs)("h3",{id:"\u5B9E\u73B0\u4EE3\u7801",children:[(0,n.jsx)("a",{"aria-hidden":"true",tabIndex:"-1",href:"#\u5B9E\u73B0\u4EE3\u7801",children:(0,n.jsx)("span",{className:"icon icon-link"})}),"\u5B9E\u73B0\u4EE3\u7801"]}),(0,n.jsx)("p",{children:s.texts[7].value}),(0,n.jsx)(i.A,{lang:"tst",children:s.texts[8].value})]})})})})}d.default=l}),94466:(function(a,d,e){e.r(d);const t=[{value:"\u524D\u6BB5\u65F6\u95F4\uFF0C\u516C\u53F8\u9700\u8981\u505A\u4E00\u4E2A\u5DE5\u4F5C\u53F0\uFF0C\u91CC\u9762\u6709\u51E0\u4E2A\u4E0D\u540C\u6743\u9650\u7684\u7EC4\u4EF6\u3002\u5177\u4F53\u7684\u9700\u6C42\u5982\u4E0B\uFF1A",paraId:0,tocIndex:0},{value:"\u4E0D\u540C\u7684\u8D26\u6237\u56E0\u4E3A\u6743\u9650\u4E0D\u540C\uFF0C\u5C55\u793A\u7684\u7EC4\u4EF6\u4E5F\u4E0D\u540C\uFF0C\u6240\u4EE5\u7EC4\u4EF6\u7684\u663E\u793A\u7EC4\u5408\u662F\u4E0D\u56FA\u5B9A\u7684\u3002",paraId:1,tocIndex:0},{value:"\u7EC4\u4EF6\u6570\u91CF\u8F83\u591A\uFF0C\u4E14\u7EC4\u4EF6\u9AD8\u5EA6\u4E0D\u5B9A\u3002",paraId:1,tocIndex:0},{value:"\u4EA7\u54C1\u8981\u6C42\u67D0\u4E2A\u7EC4\u4EF6\u56FA\u5B9A\u5230\u67D0\u4E2A\u4F4D\u7F6E\uFF0C\u5373\u4F7F\u524D\u9762\u6CA1\u6709\u5176\u4ED6\u7EC4\u4EF6\u4E86\uFF0C\u6240\u4EE5\u9700\u8981\u81EA\u5B9A\u4E49\u7EC4\u4EF6\u7684\u6392\u5E8F\u3002",paraId:1,tocIndex:0},{value:"\u56E0\u6B64\uFF0C\u7ECF\u8FC7\u8BC4\u4F30\uFF0C\u6211\u51B3\u5B9A\u4F7F\u7528",paraId:2,tocIndex:0},{value:"react-masonry-css",paraId:2,tocIndex:0},{value:"\u7011\u5E03\u6D41\u5E03\u5C40\u6765\u5B9E\u73B0\u8FD9\u4E2A\u9700\u6C42\u3002",paraId:2,tocIndex:0},{value:"\u4EE5\u4E0B\u662F\u6211\u5B9E\u73B0\u8FD9\u4E2A\u529F\u80FD\u7684\u8FC7\u7A0B\uFF1A",paraId:3,tocIndex:1},{value:`import React, { useState, useEffect } from 'react';
import Masonry from 'react-masonry-css'; // \u5F15\u5165\u7011\u5E03\u6D41\u5E03\u5C40\u7EC4\u4EF6
import { createUseStyle } from 'react-jss';

const useStyle = createUseStyle({
  masonry: {
    display: 'flex',
    margin: '0 -20px', // \u62B5\u6D88\u5217\u7684\u5DE6\u8FB9\u8DDD
    width: 'auto',
  },
  masonryColumn: {
    paddingLeft: '20px', // \u5217\u7684\u95F4\u8DDD
    backgroundClip: 'padding-box',
  },
  item: {
    marginBottom: '20px',
  }
})

const MasonryLayout = () => {
  const classes = useStyle();
  const sortedCardList = useMemo(() => {
    const allCardList = [
    {
      key: 'overviewCard',
      component: <div>component1</div>,
      height: 168
      visible: true,
      fixed: false,
    },
    {
      key: 'taskCard',
      component: <div>component2</div>,
      height: 168,
      visible: true,
      fixed: false,
    },
    {
      key: 'projectCard',
      component: <div>component3</div>,
      height: 295,
      visible: true,
      fixed: false,
    },
    {
      key: 'customCard',
      component: <div>component4</div>,
      height: 233,
      visible: true,
      fixed: true, // \u56FA\u5B9A\u4F4D\u7F6E\u7684\u7EC4\u4EF6
    },
    {
      key: 'reportCard',
      component: <div>component5</div>,
      height: 294,
      visible: true,
      fixed: false,
    },
    {
      key: 'statisticCard',
      component: <div>component6</div>,
      height: 200,
      visible: true,
      fixed: false,
    },
    {
      key: 'calendarCard',
      component: <div>component7</div>,
      height: 168,
      visible: true,
      fixed: false,
    },
  ];

    const fixedIndex = 3; // \u56FA\u5B9A\u7EC4\u4EF6\u7684\u4F4D\u7F6E
    const visibleCard = allCardList.filter(card => card.visible);
    const fixedCard = visibleCard.find(card => card.fixed);
    const otherCards = visibleCard.filter(card => !card.fixed);

    // \u7A7A\u7684card\uFF0C \u7528\u4E8E\u5360\u4F4D\uFF08\u56E0\u4E3A\u6743\u9650\u95EE\u9898\uFF0C\u53EF\u80FD\u603B\u7684card\u7684\u4E2A\u6570\u5C0F\u4E8E4\uFF09
    if (otherCards.length < fixedIndex) {
      const emptyCard = {
        key: 'emptyCard',
        component: <div style={{ height: 168 }} />,
        height: 233,
        visible: true,
        fixed: false,
      }
      const newVisibleCard = [...visibleCard];
      newVisibleCard.splice(fixedIndex - 1, 0, emptyCard);
      return newVisibleCard; // \u8FD4\u56DE\u65B0\u7684card\u5217\u8868
    }

    // \u5C06\u56FA\u5B9A\u4F4D\u7F6E\u7684\u7EC4\u4EF6\u653E\u5728\u6307\u5B9A\u4F4D\u7F6E
    const sortedCards = [
      ...otherCards.slice(0, fixedIndex),
      fixedCard,
      ...otherCards.slice(fixedIndex),
    ];

    return sortedCards;
  }, [children]);

  const breakpointColsColumns = {
    default: 4,
    1100: 3,
    700: 2,
    500: 1,
  }

  return (
    <Masonry breakpointCols={breakpointColsColumns} className={classes.masonryGrid} columnClassName={classes.masonryColumn}>
      {sortedCardList.map(card => (
        <div key={card.key} className={classes.item} style={{ height: card.height }}>
          {card.component}
        </div>
      ))}
    </Masonry>
  )
}

`,paraId:4,tocIndex:1}];e.d(d,["texts",0,t])})}]);
