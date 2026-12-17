---
layout: story
title: "Can a monkey beat Wall Street?"
description: "Simple stock-picking rules against a thousand random monkeys"
permalink: /
body_class: jungle
feature_image: images/Chimpanzee.png
---


> "A blindfolded monkey throwing darts at a newspaper's financial pages could select a portfolio that would do just as well as one carefully selected by experts." <cite>Burton Malkiel, A Random Walk Down Wall Street (1973)</cite>

## Introduction 

Investment advice is full of simple rules: buy what has been rising, buy what is calm, buy what has just fallen. We put three of these rules against a thousand monkeys that pick stocks at random. A rule only shows skill if it ends up in the upper tail of what pure chance produces.

*To be written: the three questions of the story (do the rules beat the monkeys, does survivorship bias change the answer, when do the rules win) and what the reader will discover.*

The first question is: Can simple stock-picking rules (momentum, low volatility, buy-the-dip) beat random portfolios ("monkeys") drawn from the same universe, and over which holding periods? 
Multiple random portfolio have been drawn at a fixed date, as well as 3 portfolios with the 3 strategies, then were held for a fixed amount of time, and then compared.
This was done at different picking dates, as well as different holding duration.

The second question is: How much of what we observe is caused by survivorship bias in the dataset, and which strategy does it inflate most? 

The final reasearch question is how and when do the strategies outperfom the monkeys. Indeed, monkeys might win in some scenarios, while the strategies might outperfom the monkeys in other situations.

## The game

*To be written: the dataset (daily prices of US stocks up to April 2020), how a monkey and a rule build a portfolio, and the holding periods we test.*

The monkey's process to construct a portfolio is very straight forward: On the given date, put all the stocks available on a wall, the throw a dart blindfolded on the wall, and pick the stock on which the dart landed. He repeats this until he picked enough stocks for his porfolio. 
Of course, we do not possess a monkey, therefore this was done with a computer, which randomly draws a fixed number of stocks among the available ones. A picked stock cannot be picked again.

For the financial professionals, they apply one of the following strategy:
- The momentum strategy: Over the year preceeding the picking date, calculate and find the stocks with the highest return, and pick them.
- The Low-volatility strategy: Over the last year, compute and find the stocks for which the daily return fluctuates the least, then pick the stocks for which the volatility varies the least.
- The buy-the-dip strategy: Pick the stocks that over the last year, had the lowest historical return. This strategy is based on the assumption that the market might overeact to bad news, but the stocks is going to go up again.

<details class="behind" markdown="1">
<summary><span class="behind-kind">Behind the maths</span> Which parameters have been chosen ?</summary>

- Dates on which to pick a porfolio: every 5 month, starting beginning of 1990
- Holding periods of 6, 12 and 36 months
- Number of different assets (stocks) to choose: 25
- A one year period to compute statistics for the strategies

</details>

So, are monkey better ? Let's find out.
Here is how many stocks the monkeys and the rules can pick from at each purchase date, after the liquidity and history filters.

{% include plotly.html file="available_assets.html" height=560 title="Total return of strategy and monkeys over periods" %}




> **Plot (interactive): line chart with shaded crashes**
>
> **Shows:** what the whole US market did over 30 years (French market return, dead firms included), and the bull, bear and crisis periods used later.
>
> **Axes:** x = year, y = growth of $1 invested in the market. Red bands = dot-com crash, 2008 and Covid.
>
> **Interaction:** hover to see the date and the crash name, range slider to zoom on a period.

## Part 1: Can simple rules beat the monkeys?

*To be written: what "beating the monkeys" means (the percentile of a rule among the 1000 monkeys) and what we expect by pure luck.*

### Histograms of monkeys with strategy results** 
Hopes you are a indiana jones fans, there gonna be a lots of hats ! 
#### On the total return
As we can see on this plots, the total return of the monkeys follows a hat shape on most of time period, relatively Gaussian. 
It's a great new ! It's show us the signature of pure luck in stock picking. Witch is the objective of the the portfolio of monkeys. 


We the only times we see a non hat curve is around crisis period, dot com bubble in 2000 and subprime in 2008. Buy the dip strategy also has very good results in those period. But keep head cool, were going to talk about it later... 


{% include plotly.html file="hist_monkey_total_return.html" height=560 title="Total return of strategy and monkeys over periods" %}

### On the sharp ratio

The values are the luck distribution of risk-adjusted performance, meaning return per unit of volatility. A rule far to the right didn't just earn more, it earned more for the risk it took.


Also the distribution is more wider with longer holding periods. Meaning the noise shrinks with larger holding periods. And the distribution is more symmetrical than the return as the sharp ratio average the mean return with standard deviation of returns.


{% include plotly.html file="hist_monkey_sharp.html" height=560 title="Sharp of strategy and monkeys over periods" %}

### How often strategy wins 
The following plot shows us how often each strategy beats 90% of the monkeys, compared with the 10% that pure luck gives. The remarkable points are :
- The 36-month intervals are very wide, so the data can't say much at that horizon.
- Buy the dip is clearly a good strategy for now, but we will talk about his bias later. 
- Momentum and low volatility works better with small holdings periods. 
- Low volatility don't really beat the monkeys. 


{% include plotly.html file="beat_rate_forest.html" height=560 title="How often each rule beats 90% of the monkeys, compared with the 10% that pure luck gives" %}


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
> **Axes:** x = holding period (6, 12, 36 months), y = median percentile among the monkeys. One line per rule with a confidence band, dashed line at 50 = median monkey.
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

## Part 2: When do the rules win?

### What does  the market look like ?
As we can see on the plot below, the market has a general upward trend, with more bull (rising) periods than bear (falling) periods. 

{% include plotly.html file="market.html" height=420 title="How did the US market change?" caption="The index starts at 100. Hover over the line to see the market level on a trading day." %}

We computed, for each  date on which we pick a portfolio, if the holding period results in a bull period or a bear period (showed in the table below).
As shown on the graph, there are much more bull (upward) holding periods.

| Holding period | Bear | Bull |
|:---------------|:----:|:----:|
| 6 months       | 18   | 54   |
| 12 months      | 13   | 58   |
| 36 months      | 10   | 56   |

### So, does the market animal changes the affinity between monkey and humans ?

{% include plotly.html file="bull_bear_raincloud_horizontal.html" height=572 title="How often did each rule beat the monkeys?" caption="Each dot represents one purchase date. A rank of 75% means the rule beat three quarters of the random portfolios. Use the menu to change the holding period." %}

From the graph above, we can see that during bear periods, the low-volatility strategy outperforms all the others.

{% include plotly.html file="bull_bear.html" height=630 title="Which rules gained ground in bear markets?" caption="Read across each row to compare bull and bear markets. Choose By strategy to see how each rule performed over 6, 12 and 36 months." %}

Looking at the graph above, some interesting results arise. First of all, buy-the-dip strategy and momentum strategy work better in bull market, regardless of the holding period. When grouping them by strategy, the buy-the-dip performs better when the holding period increases, which is the exact opposite of the momentum porfolio. This can be explained by the fact that buy-the-dip relies on the fact that the assets will rise again, which can take some time and so since the market is globally rising, the more time we hold onto the assets, the more chances we have that it will rise. 
On the contrary, momentum is based on currently well performing stocks, which the longer you hold, the bigger the risk is that those stocks perform as good as at the beginning.

Now, we see that low-volatility strategy actually performs much better in bear markets, and the difference between a bull market and bear market is big. This strategy, in a bear market, is actually the only case where, regardless of the holding time, the strategy substantially outperforms the monkeys. From this, we can see that the when the market is not doing well, having a defensive strategy is better than random picking. 

Lastly, it seems that the momentum strategy is quite bad compared to random picking, as in no scenario except one (and barely) is it doing better than the monkeys.

{% include plotly.html file="sharpe.html" height=570 title="Mean Sharpe ranks in rising and falling markets" %}

Let us now look at the sharpe ratio metrics instead of the return. The Sharpe ratio, intuitively, measures how much excess return an investment generates per unit of risk taken. So by looking at the plot and grouping by strategies, we clearly see that the low-volatility strategy is outpoerforms the monkeys as well as the other strategies, and it still performs better when the market is falling over the period (bear period). This tells us that when accounting for the risk taken, monkey's portfolios are worse than the ones made with the low-volatility strategy.
Also here, it seems that the 2 other strategies do not really do better than monkeys.

{% include plotly.html file="market_scatter.html" height=520 title="How closely did each rule’s rank track the market?" caption="Each point pairs the market return with the share of monkeys beaten over the same period. Select a single rule for a closer look." %}

Let us now look at the graph above. The $\rho$ value is the spearman correlation. As disscussed previously, the low-volatilty strategy is negatively corellated with the market. Interstingly, it seems that the buy-the-dip strategy is either doing very good or very bad, few points are in the middle. This suggests that it is a risky strategy, and not very reliable in this simulation.

## Is it statistically significant ?

A thousand monkeys help us measure how well a rule did on one purchase date. They can't give us a thousand different versions of 2008. We picked new portfolios every five months, so consecutive 12-month windows share seven months of market history. One crash can affect several results.

For each rule and holding period, we compared the average share of monkeys beaten on total return in bear and bull markets. We used Newey–West standard errors to account for overlapping windows and Holm's correction for testing nine differences at once. Four of the nine differences were statistically significant at the 5% level.
<iframe
  src="{{ '/assets/figures/bull_bear_significance.html' | relative_url }}"
  title="Differences in the share of monkeys beaten in bear and bull markets, by rule and holding period"
  width="100%"
  height="620"
  style="border:none; display:block;"
  loading="lazy">
</iframe>
Low volatility ranked significantly higher in bear markets at all three horizons. Over 12 months, it beat 87.5% of the monkeys on average when the market fell, compared with 26.1% when it rose. That's a gap of 61.4 percentage points.

Does the gap survive if we remove the overlap? Switch to Non-overlapping windows. By keeping every third purchase date, we spaced our 12-month portfolios 15 months apart. Across the three possible starting dates, the gap for low volatility ranged from 49.0 to 70.3 points.

Momentum ranked lower in bear markets. Only the 36-month gap of −36.0 points was significant in our main test. At 6 and 12 months, both adjusted p-values were 0.056, just above 0.05. Those two results were sensitive to how many neighbouring windows we included in the uncertainty estimate.

For buy the dip, the average rank was lower in bear markets at all three horizons, but none of the differences was statistically significant.

How far can we generalise the 36-month results? All ten bear windows overlapped either 2002 or 2008. Once we set those years aside, we had no falling 36-month windows left to compare.

## How did the portfolios react to the 2008 market crash ?

Of those ten 36-month bear windows, six overlapped 2008. In those six, momentum beat just 5.4% of the monkeys on average, while low volatility beat 94.1%.

Why did momentum struggle so much? One possible explanation is that since this strategy selects assets based on their strong past performance, it leaves it vulnerable when market trends change sharply. However, we would need to examine its holdings to confirm this explanation.

Low volatility's stronger showing is consistent with a more defensive portfolio whose assets may have suffered smaller losses during the crash. But strong relative performance does not necessarily mean that the portfolio made a profit.

This suggest that the competitiveness of random selection is sensitive to the investment window but also the strategy it is compared with.

{% include plotly.html file="momentum_low_volatility_timeline.html" height=600 %}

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

## Part 3: Is it all real? Survivorship bias

Our dataset has a blind spot: it only contains companies that were **still listed in April 2020**. Lehman Brothers, Enron or Blockbuster are simply not there. Every firm that went bankrupt, was delisted or was bought before 2020 has vanished from the data, and with it every bad ending. Both the monkeys and the rules only ever pick among the survivors.

How much does this flatter How much does this flatter the returns of monkeys and strategies?? To find out, we need a dataset that *did* keep the dead firms. Kenneth French publishes monthly portfolio returns built from all US stocks (NYSE, AMEX and NASDAQ), dead ones included. We rebuilt exactly the same portfolios with our survivors-only data: the gap between the two versions is the survivorship bias.

### The companies that vanished

{% include plotly.html file="survivorship_firms.html" height=500 title="Going back in time, our data loses most of the market" source="results_RQ2_survivorship_bias.ipynb" section="6" %}

In 1990, French's data counts 5,357 US firms. Ours has only 905 stocks for that year: **at most 17% of the market**. The real market peaked at about 6,650 firms at the end of 1997, then lost half of them by 2020: the dot-com crash, the 2008 crisis, mergers and fewer new listings. None of the firms that disappeared along the way are in our data. Our count, on the other hand, grows steadily towards 2020, because survivors accumulate.

### Where the missing firms hide

Not all stocks are affected equally. Each month, we rank stocks into ten groups (deciles), either by their return over the past year or by how much their price moves (volatility), and compare the average return of each group in both datasets.

{% include plotly.html file="survivorship_deciles.html" height=500 title="Survivors look richer than the market really was" source="results_RQ2_survivorship_bias.ipynb" section="6.2" %}

The bias sits at the **extremes**. Among last year's losers, survivors earn 14.0% per year against 3.8% for all firms: **+10 points**. Among last year's winners, 25.8% against 15.3%: **+11 points**. In the middle deciles, the two datasets differ by only 0 to 2 points. This makes sense: the firms that crash and disappear are mostly found among the big losers, and many past stars later fall and vanish too.

Switch to volatility and the most volatile stocks show the largest gap of all (+13 points). The calmest stocks are the only group where survivors do *worse* than the full market (−3 points).

### The further back, the bigger the problem

{% include plotly.html file="survivorship_start_year.html" height=510 title="The further back we start, the bigger the survivorship bias" source="results_RQ2_survivorship_bias.ipynb" section="6.3" %}

The filter "still listed in 2020" is harsh for 1990 and almost harmless for 2015. Start investing in 1990 and survivors inflate the returns of past losers and past winners by about 10 points per year until 2020. Start in 2010 and the gap falls to about 5 points for losers and 2 points for winners.

### Our rules shop exactly where the bias is

{% include plotly.html file="survivorship_shopping.html" height=700 title="The rules buy where the bias is, then their stocks drift back" source="results_RQ2_survivorship_bias.ipynb" section="6.5" %}

Look at the first column. Momentum spends 83% of its time in the winners decile, buy-the-dip 89% in the losers decile, and low volatility 94% in the calmest decile. The monkeys spread evenly, about 10% in each decile. So momentum and buy-the-dip sit right where the bias is largest, while low volatility sits in the only decile where it is negative.

Now move right. The longer a portfolio is held, the more its stocks drift back towards the middle: after 36 months, momentum spends only 29% of its time among the winners and buy-the-dip 39% among the losers. Low volatility barely moves: calm stocks stay calm.

The numbers in each panel give the resulting bias per year. Held for 6 months, momentum and buy-the-dip get about **+8.5% per year** from survivorship, three times more than the monkeys (+2.9%). Low volatility gets −2.3%.

### So, does the verdict survive?

We now remove from every portfolio, rules and monkeys alike, the extra return its stocks owe to survivorship, and rank each rule among the 1000 monkeys again.

{% include plotly.html file="survivorship_verdict.html" height=520 title="Corrected for survivorship: who still beats the monkeys?" source="results_RQ2_survivorship_bias.ipynb" section="6.6" %}

- **Buy-the-dip falls the most.** Held 6 months, it went from beating 61% of the monkeys to only 20%. Held 36 months, from 88% to 73%. That last result was the only one of Part 1 clearly above the median monkey (95% confidence interval: 68 to 98). Once corrected, the interval becomes 28 to 93: it could be luck.
- **Momentum gets even worse**, beating only 17%, 4% and 6% of the monkeys (6, 12 and 36 months).
- **Low volatility climbs back** towards the median monkey: 51%, 48% and 38%. Its poor raw result was partly caused by the survivorship bias working *against* it.

The monkeys are not spared either: their stocks are survivors too. Corrected, the median monkey earns about two points less per year.

| Holding period | Median monkey, raw | Median monkey, corrected |
|---|---|---|
| 6 months | 17.2% per year | 15.2% per year |
| 12 months | 15.3% per year | 13.0% per year |
| 36 months | 13.8% per year | 11.4% per year |

<details class="behind" markdown="1">
<summary><span class="behind-kind">Behind the data</span> Can we trust this correction?</summary>

**Our correction gives the order of magnitude of the bias, not an exact measure.**

+ **French's portfolios are not our rules.** They hold all stocks of a decile and change them every month, while our rules hold 25 stocks for months. We use the bias of the deciles our rules buy as an estimate of their own.
+ **The two datasets do not contain exactly the same securities.** French only keeps ordinary shares; our data also has ADRs, preferred shares and other securities, and very few stocks before the 1990s.
+ **We cap absurd monthly returns** (above +100%) caused by errors in the data. This may also remove a few genuine rebounds, mostly among past losers.
+ **The uncertainty is large.** We have about 70 purchase dates, and the holding periods overlap. Thirty years sound like a lot, but they only contain about ten independent 3-year bets: not enough to tell a skilled rule from a lucky monkey.

</details>

<div class="findings">
{% include finding.html n="01" value="+10 pts" trend="up" title="Survivors flatter the extremes." text="Among last year's losers, survivors earn 14.0% per year against 3.8% for all firms." %}
{% include finding.html n="02" value="61% → 20%" trend="down" title="Buy-the-dip falls the most." text="Held 6 months, it beats only 20% of the monkeys once corrected, instead of 61%." %}
{% include finding.html n="03" value="−2 pts" trend="down" title="The monkeys are not spared either." text="Corrected, the median monkey earns about two points less per year." %}
</div>

**In short:** buy-the-dip looked like the best rule, but much of its edge came from buying the losers that happened to survive. Once the dead firms are taken into account, no rule clearly beats the monkeys.

*To be written: the answer to Part 3.*

## Conclusion: so, can a monkey beat Wall Street?

> **Plot (static): verdict heatmap**
>
> **Shows:** the whole story in one picture.
>
> **Axes:** rows = rules, columns = questions (beats the monkeys? after risk? after the bias? in bull markets? in bear markets?). Blue = the rule beats the monkeys, red = it loses, intensity = by how much.


*To be written: the take-home message.*

*Curious about the methods? Everything (code, statistical tests, details) is in our [GitHub repository](https://github.com/epfl-ada/ada2026-ada-2026-project-group-93).*
