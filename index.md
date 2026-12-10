---
layout: page
title: "Can a monkey beat Wall Street?"
description: "Simple stock-picking rules against a thousand random monkeys"
permalink: /
body_class: jungle
---

> "A blindfolded monkey throwing darts at a newspaper's financial pages could select a portfolio that would do just as well as one carefully selected by experts." <cite>Burton Malkiel, A Random Walk Down Wall Street (1973)</cite>

## Introduction

Investment advice is full of simple rules: buy what has been rising, buy what is calm, buy what has just fallen. We put three of these rules against a thousand monkeys that pick stocks at random. A rule only shows skill if it ends up in the upper tail of what pure chance produces.

*To be written: the three questions of the story (do the rules beat the monkeys, does survivorship bias change the answer, when do the rules win) and what the reader will discover.*

## The game

*To be written: the dataset (daily prices of US stocks up to April 2020), how a monkey and a rule build a portfolio, and the holding periods we test.*

> **Plot (static): line chart**
>
> **Shows:** how many stocks the monkeys and the rules can pick from at each purchase date, after the liquidity and history filters.
>
> **Axes:** x = purchase date (1990 to 2020), y = number of stocks in the pool.

> **Plot (interactive): line chart with shaded crashes**
>
> **Shows:** what the whole US market did over 30 years (French market return, dead firms included), and the bull, bear and crisis periods used later.
>
> **Axes:** x = year, y = growth of $1 invested in the market. Red bands = dot-com crash, 2008 and Covid.
>
> **Interaction:** hover to see the date and the crash name, range slider to zoom on a period.

## Part 1: Can simple rules beat the monkeys?

*To be written: what "beating the monkeys" means (the percentile of a rule among the 1000 monkeys) and what we expect by pure luck.*

> **Plot (interactive): histogram with vertical lines**
>
> **Shows:** where each rule lands among the 1000 monkeys on one purchase date.
>
> **Axes:** x = return of each portfolio over the holding period, y = number of monkeys. Grey bars = monkeys, one coloured vertical line per rule.
>
> **Interaction:** slider to change the purchase date, dropdown to change the holding period (3, 6 or 12 months). The legend shows the percentile of each rule.

> **Plot (interactive): forest plot (dot + confidence interval)**
>
> **Shows:** how often each rule beats 90% of the monkeys, compared with the 10% that pure luck gives.
>
> **Axes:** x = share of purchase dates where the rule beats 90% of the monkeys, y = rule (one dot per holding period). Dashed line at 10%.
>
> **Interaction:** hover to see the exact value, the confidence interval and the binomial test p-value.

> **Plot (interactive): ECDF (cumulative distribution)**
>
> **Shows:** whether the rules look like skill or luck. Pure luck gives a straight diagonal.
>
> **Axes:** x = percentile of the rule among the monkeys (0 to 100), y = share of purchase dates below that percentile. One curve per rule, dashed diagonal = luck.
>
> **Interaction:** dropdown for the holding period, hover to read the values.

> **Plot (interactive): slope chart**
>
> **Shows:** whether holding the stocks longer helps a rule.
>
> **Axes:** x = holding period (3, 6, 12 months), y = median percentile among the monkeys. One line per rule with a confidence band, dashed line at 50 = median monkey.
>
> **Interaction:** hover, click the legend to hide a rule.

> **Plot (interactive): scatter with marginal histograms (jointplot)**
>
> **Shows:** whether taking risk into account changes the verdict.
>
> **Axes:** x = percentile on return, y = percentile on Sharpe ratio. One dot per purchase date, coloured by rule, dashed diagonal. Below the diagonal = good return but too risky.
>
> **Interaction:** hover to see the date, click the legend to show one rule only.

> **Plot (interactive): line chart with a monkey band**
>
> **Shows:** how much money you would have made by following each rule.
>
> **Axes:** x = year, y = value of $1000 reinvested every 12 months. One line per rule, grey line = median monkey, grey band = 5% to 95% of the monkeys.
>
> **Interaction:** slider to choose the start year, click the legend to hide a rule.

*To be written: the answer to Part 1.*

## Part 2: Is it all real? Survivorship bias

*To be written: our data only contains firms that still existed in 2020, so the firms that went bankrupt are missing. Why this can make both the monkeys and the rules look better than they really were.*

> **Plot (static): two lines with a shaded gap**
>
> **Shows:** how many firms are missing from our data.
>
> **Axes:** x = year (1980 to 2020), y = number of firms. Grey line = all US firms (Ken French data), purple line = firms in our dataset. Shaded gap = firms that died before 2020.

> **Plot (interactive): dumbbell chart**
>
> **Shows:** which kind of stocks is inflated the most by the bias.
>
> **Axes:** x = momentum decile (from past losers to past winners), y = average monthly return. Grey dot = all firms (French), purple dot = our dataset. The length between the two dots = the bias.
>
> **Interaction:** hover to see both returns and the gap with its confidence interval.

> **Plot (interactive): line chart**
>
> **Shows:** whether the bias is bigger in the past.
>
> **Axes:** x = decade, y = gap between our data and French (% per month). One line for past winners, one for past losers, one for all stocks.
>
> **Interaction:** click the legend to show or hide a line, hover for the values.

> **Plot (static): forest plot**
>
> **Shows:** whether the rules are more biased than the monkeys. Only this difference can change our verdict.
>
> **Axes:** x = extra return due to the bias (% per year), y = monkeys and the three rules. Dot = estimate, line = confidence interval.

> **Plot (interactive): verdict tracker (moving dots)**
>
> **Shows:** whether the verdict of Part 1 survives the bias.
>
> **Axes:** x = share of purchase dates where the rule beats 90% of the monkeys, y = rule. Open dot = raw result, filled dot = result in the chosen scenario. Dashed line at 10% = luck.
>
> **Interaction:** buttons "Raw", "Bias-corrected" and "2010–2019 only" (years with little bias). The dots move to the new value.

*To be written: the answer to Part 2, and the limits of the correction.*

## Part 3: When do the rules win?

*To be written: the rules do not win or lose all the time. Does it depend on what the market is doing?*

> **Plot (interactive): heatmap timeline**
>
> **Shows:** when each rule beats the monkeys.
>
> **Axes:** x = purchase date, y = rule (one row each). Colour = percentile among the monkeys (darker = beats more monkeys). Red bands = crashes, market line on top.
>
> **Interaction:** hover a cell to see the date, the percentile and the market return.

> **Plot (interactive): scatter with trend line (one panel per rule)**
>
> **Shows:** whether the direction of the market explains the result.
>
> **Axes:** x = market return during the holding period, y = percentile of the rule among the monkeys. One dot per purchase date. A rising cloud = the rule wins when the market goes up.
>
> **Interaction:** dropdown to choose the rule, hover to see the date. Spearman correlation shown on the plot.

> **Plot (interactive): raincloud plot (half violin + dots)**
>
> **Shows:** which rule wins in bull markets, bear markets and crises.
>
> **Axes:** x = market regime (bull, bear, crisis), y = percentile among the monkeys. One half violin and one dot per purchase date for each rule.
>
> **Interaction:** hover a dot to see the date.

> **Plot (interactive): animated line chart (small multiples)**
>
> **Shows:** what happens to each rule during a crash.
>
> **Axes:** x = months since the start of the crash, y = portfolio value. One panel per crash (dot-com, 2008, Covid), one line per rule, grey band = monkeys.
>
> **Interaction:** play button to animate month by month, menu to choose the crash.

*To be written: the answer to Part 3.*

## Conclusion: so, can a monkey beat Wall Street?

> **Plot (static): verdict heatmap**
>
> **Shows:** the whole story in one picture.
>
> **Axes:** rows = rules, columns = questions (beats the monkeys? after risk? after the bias? in bull markets? in bear markets?). Blue = the rule beats the monkeys, red = it loses, intensity = by how much.

*To be written: the take-home message.*

*Curious about the methods? Everything (code, statistical tests, details) is in our [GitHub repository](https://github.com/epfl-ada/ada2026-ada-2026-project-group-93).*
