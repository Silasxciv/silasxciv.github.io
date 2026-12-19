---
layout: post
title: EXCEL绘制3sigma直方图和正态曲线
comments: true
tags:
  - EXCEL
categories: 
  - 教程
date: 2026-12-19 16:57:47
---
EXCLE里有一行数，不知道这行数大致是不是正态分布，还要拿3σ来作为判读，需要画一个直方图，并在图上拟合一条正态分布曲线。这套东西用EXCEL是可以简单画出来的。

<!--more-->

## 第一步：汇总原始数据

为了演示方便，我在EXCEL中生成了100个随机数，放在了B2:CW2；
```
  =RANDBETWEEN(1000,9000)/100
```
![插入图片](/assets/images/261219_1.jpg)

## 第二步：计算3σ数据

原始数据在B2:CW2，在CX2用函数计算均值，在CY2用函数计算标准差；
```
  =AVERAGE(B2:CW2)
  =STDEV.S(B2:CW2)
```
在CZ2~DH2计算μ±1σ、μ±2σ、μ±3σ的取值范围、频数、频率；
```
  =TEXT((CX2-(1*CY2)),"0.00")&"~"&TEXT((CX2+(1*CY2)),"0.00")
  =COUNTIFS(B2:CW2,">="&CX2-(1*CY2),B2:CW2,"<="&CX2+(1*CY2))
  =DA2/COUNTA(B2:CW2)
  =TEXT((CX2-(2*CY2)),"0.00")&"~"&TEXT((CX2+(2*CY2)),"0.00")
  =COUNTIFS(B2:CW2,">="&CX2-(2*CY2),B2:CW2,"<="&CX2+(2*CY2))
  =DD2/COUNTA(B2:CW2)
  =TEXT((CX2-(3*CY2)),"0.00")&"~"&TEXT((CX2+(3*CY2)),"0.00")
  =COUNTIFS(B2:CW2,">="&CX2-(3*CY2),B2:CW2,"<="&CX2+(3*CY2))
  =DG2/COUNTA(B2:CW2)
```
![插入图片](/assets/images/261219_2.jpg)

## 第三步：绘图前准备

要画3σ的直方图，需要把数据先分成若干块，±1σ最少两组、±2σ最少两组、±3σ最少两组，3σ范围内的至少是6的倍数，我用12组，再加上超出±3σ的最少两组，也就是需要准备14个组，那就需要15个点，DJ2到DX2放置这15个点，用来划分14个组；

CX2是均值，CY2是标准差，那么第一个点放置数据的下限，我们再算3sigma，那我放了10倍σ，应该是能覆盖下限；第二个点放置数据μ-3σ的值；第三个点放置第二个点加上6倍σ除以12，以此类推到到第十四个点，刚好也是μ+3σ的值；第十五个点和第一个点想法一样，放置数据的上限。

```
  =CX2-(10*CY2)
  =CX2-(3*CY2)
  =DK2+((6*CY2)/12)
  =DL2+((6*CY2)/12)
  =DM2+((6*CY2)/12)
  =DN2+((6*CY2)/12)
  =DO2+((6*CY2)/12)
  =DP2+((6*CY2)/12)
  =DQ2+((6*CY2)/12)
  =DR2+((6*CY2)/12)
  =DS2+((6*CY2)/12)
  =DT2+((6*CY2)/12)
  =DU2+((6*CY2)/12)
  =DV2+((6*CY2)/12)
  =CX2+(10*CY2)
```

DY2到EL这14个格子放置上面十四个组的频数，前后范围就由上面15个点来确定，需要注意大于等于或小于等于号的使用，放置漏算和重复计算数据；

```
  =COUNTIFS(B2:CW2,">="&DJ2,B2:CW2,"<"&DK2)
  =COUNTIFS(B2:CW2,">="&DK2,B2:CW2,"<"&DL2)
  =COUNTIFS(B2:CW2,">="&DL2,B2:CW2,"<"&DM2)
  =COUNTIFS(B2:CW2,">="&DM2,B2:CW2,"<"&DN2)
  =COUNTIFS(B2:CW2,">="&DN2,B2:CW2,"<"&DO2)
  =COUNTIFS(B2:CW2,">="&DO2,B2:CW2,"<"&DP2)
  =COUNTIFS(B2:CW2,">="&DP2,B2:CW2,"<"&DQ2)
  =COUNTIFS(B2:CW2,">="&DQ2,B2:CW2,"<"&DR2)
  =COUNTIFS(B2:CW2,">="&DR2,B2:CW2,"<"&DS2)
  =COUNTIFS(B2:CW2,">="&DS2,B2:CW2,"<"&DT2)
  =COUNTIFS(B2:CW2,">="&DT2,B2:CW2,"<"&DU2)
  =COUNTIFS(B2:CW2,">="&DU2,B2:CW2,"<"&DV2)
  =COUNTIFS(B2:CW2,">="&DV2,B2:CW2,"<"&DW2)
  =COUNTIFS(B2:CW2,">="&DW2,B2:CW2,"<="&DX2)
```

EM到EZ这14个格子放置上面十四个组的概率密度，参数是那15个点里的后14个点、平均数和标准差

```
  =NORM.DIST(DJ2,$CX$2,$CY$2,FALSE)
  =NORM.DIST(DK2,$CX$2,$CY$2,FALSE)
  =NORM.DIST(DL2,$CX$2,$CY$2,FALSE)
  =NORM.DIST(DM2,$CX$2,$CY$2,FALSE)
  =NORM.DIST(DN2,$CX$2,$CY$2,FALSE)
  =NORM.DIST(DO2,$CX$2,$CY$2,FALSE)
  =NORM.DIST(DP2,$CX$2,$CY$2,FALSE)
  =NORM.DIST(DQ2,$CX$2,$CY$2,FALSE)
  =NORM.DIST(DR2,$CX$2,$CY$2,FALSE)
  =NORM.DIST(DS2,$CX$2,$CY$2,FALSE)
  =NORM.DIST(DT2,$CX$2,$CY$2,FALSE)
  =NORM.DIST(DU2,$CX$2,$CY$2,FALSE)
  =NORM.DIST(DV2,$CX$2,$CY$2,FALSE)
  =NORM.DIST(DW2,$CX$2,$CY$2,FALSE)

```

![插入图片](/assets/images/261219_3.jpg)

到此准备活动就完成了。

## 第四步：绘图

随便先选择一点数，插入一个簇状柱形图，数据后续还有修改；

![插入图片](/assets/images/261219_4.jpg)

在插入的图表中右击，选择数据，轴标签里选择15个点的后14个点，系列里添加两项，一项是频数，选上一步计算的14个频数，一项是概率密度，选上一步计算的14个概率密度，点击确定；

![插入图片](/assets/images/261219_5.jpg)

![插入图片](/assets/images/261219_6.jpg)

在图表上右击，更改图表类型，组合图里，把概率密度改成折线图；

![插入图片](/assets/images/261219_7.jpg)

在图表中双击这条折线，打开的属性里，选择系列绘制在次坐标轴和平滑线两处设置；

![插入图片](/assets/images/261219_8.jpg)

绘制完成。