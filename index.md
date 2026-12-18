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

Investment advice is full of simple rules: buy what has been rising, buy what is calm, buy what has just fallen. To test whether any of them actually work, we put three such rules against a thousand monkeys picking stocks at random. A rule only shows real skill if it lands in the upper tail of what pure chance produces.

Our analysis follows three questions:

1. **[Can simple rules beat the monkeys?](#part-1-can-simple-rules-beat-the-monkeys)** We compare each strategy's performance with the full distribution of random portfolios.
2. **[When and why do they win or lose?](#part-2-when-do-the-rules-win)** A strategy may beat chance in some market conditions and fall behind it in others, so we look at where each one's advantage comes from.
3. **[Is it all real?](#part-3-is-it-all-real-survivorship-bias)** Our dataset contains only stocks that survived, which can make some strategies look better than they are. We estimate how large this survivorship bias is and which strategy it inflates the most.

### Exploring the playground
Monkeys and rules all shop in the same market: the Kaggle *Stock Market Dataset*, daily Yahoo Finance prices of the stocks and ETFs traded on NASDAQ, up to April 2020. We only use the stocks: 5,884 of them, some going back to 1962, about 24 million stock-days in total.

Although some prices go back to 1962, the dataset holds too few stocks before the 1980s to draw many different portfolios. To give both monkeys and the rules enough stocks to pick from, we decided to limit the dataset from 1990 on, so that the pool has at least about 550 stocks to choose from.

One thing no cleaning can fix: 99.9% of the stocks in the dataset are still listed in April 2020. Firms that went bankrupt or disappeared are simply not there, so a monkey picking stocks in 1995 can only pick future survivors. We come back to this in "Is it all real?".


### The game

The monkey's process to construct a portfolio is very straightforward: On the given date, put all the stocks available on a wall, then throw a dart blindfolded on the wall, and pick the stock on which the dart landed. He repeats this until he picked enough stocks for his portfolio. 
Of course, we do not possess a monkey, therefore this was done with a computer, which randomly draws a fixed number of stocks among the available ones. A picked stock cannot be picked again.

{% include dartwall.html mode="game" %}


For the financial professionals, they apply one of the following strategy:
- The momentum strategy: Over the year preceding the picking date, calculate and find the stocks with the highest return, and pick them.
- The Low-volatility strategy: Over the last year, compute and find the stocks for which the daily return fluctuates the least, then pick the stocks for which the volatility varies the least.
- The buy-the-dip strategy: Pick the stocks that over the last year, had the lowest historical return. This strategy is based on the assumption that the market might overreact to bad news, but the stocks is going to go up again.

<details class="behind" markdown="1">
<summary><span class="behind-kind">Behind the maths</span> Which parameters have been chosen ?</summary>

- Dates on which to pick a portfolio: every 5 month, starting beginning of 1990
- Holding periods of 6, 12 and 36 months
- Number of different assets (stocks) to choose: 25
- A one year period to compute statistics for the strategies

</details>

### So, are monkeys better? Let’s find out.
Here is how many stocks the monkeys and the rules can pick from at each purchase date, after the liquidity and history filters.

{% include plotly.html file="available_assets.html" height=400 title="Number of available stocks over time" %}


## Part 1: Can simple rules beat the monkeys?
<!--
*To be written: what "beating the monkeys" means (the percentile of a rule among the 1000 monkeys) and what we expect by pure luck.*
-->
### Histograms of monkeys with strategy results
{% include poll.html variant="margin" id="beat-90" question="Which rule beats 90% of the monkeys most often?" options="Momentum|Low volatility|Buy-the-dip" answer="3" reveal="**Buy-the-dip.** It is clearly a good strategy for now, but we will talk about [this bias](#part-3-is-it-all-real-survivorship-bias) later." %}

Hopes you are a indiana jones fans, there's gonna be a lots of hats ! 
#### On the total return
As we can see on these plots, the total return of the monkeys follows a hat shape on most of time period, relatively Gaussian. 
It's great news! It shows us the signature of pure luck in stock picking. Which is the objective of the portfolio of monkeys. 


The only times we see a non hat curve is around crisis period, [dot com bubble in 2000](#what-changed-during-the-dot-com-crash) and [subprime in 2008](#how-did-the-portfolios-react-to-the-2008-market-crash). Buy the dip strategy also has very good results in those period. But keep head cool, were going to talk about it later... 


{% include plotly.html file="hist_monkey_total_return.html" height=620 title="Total return of strategy and monkeys over periods" wide=true %}

### On the Sharpe ratio


The values are the luck distribution of risk-adjusted performance, meaning return per unit of volatility. A rule far to the right didn't just earn more, it earned more for the risk it took.


Also the distribution is narrower with longer holding periods. Meaning the noise shrinks with larger holding periods. And the distribution is more symmetrical than the return as the Sharpe ratio average the mean return with standard deviation of returns.


{% include plotly.html file="hist_monkey_sharp.html" height=620 title="Sharpe ratio of strategy and monkeys over periods" wide=true %}

### How often strategy wins 


The following plot shows us how often each strategy beats 90% of the monkeys, compared with the 10% that pure luck gives. The remarkable points are :
- Buy the dip is clearly a good strategy for now, but we will talk about [this bias](#part-3-is-it-all-real-survivorship-bias) later. 
- Momentum and low volatility works better with small holdings periods. It's the opposite for the buy the dip 
- Low volatility don't really beat the monkeys. 

So, overall, the strategy seems to be a bit better than the monkeys on individual purchase dates. But we will have to take in count the survivorship bias (RQ3)


{% include plotly.html file="beat_rate_forest.html" height=500 title="How often each rule beats 90% of the monkeys, compared with the 10% that pure luck gives" %}

### Skill or luck ? 

Below the diagonal, strategy finishes higher more often than luck. Above, it finishes low more often. 


The shape stay the same and amplified as holding increase.

The picture is clear at 36 months : 
- Buy the dip : land high more often than luck almost everywhere. Only 27% dates are in the bottom half and 48.5% are in the top 5%. 
- Momentum :  above, in the bottom 5% we have 42.4% of dates
- Low volatility : well above the luck diagonal, 70% of dates in the bottom 25%. This fits the low-beta behaviour in a mostly rising market.

The curves jump at both ends and are fairly flat in the middle. The rules are concentrated bets that behave very differently from a random portfolio. Many dates sit around 0 or 100, meaning the rule did worse or better than all monkeys.
So every rule is extreme much more often than luck. 

{% include plotly.html file="percentile_ecdf.html" height=640 title="ECDF (cumulative distribution)" %}

<div class="findings">
{% include finding.html n="01" value="27%" trend="up" title="Buy-the-dip lands high more often than luck." text="At 36 months, only 27% of its purchase dates are in the bottom half of the monkeys." %}
{% include finding.html n="02" value="70%" trend="down" title="Low volatility finishes low more often than luck." text="At 36 months, 70% of its purchase dates are in the bottom 25% of the monkeys." %}
</div>


### Holding or not Holding ? 

At 6 months, nothing is significant. All CIs contain 50 and overlap, so the rules can't be told apart from luck or from each other.

And about each strategy : 
- Buy the dip : Only rule above 50 at every horizon, but it is significant only at 36 months.
- Low volatility : Below 50 everywhere and significantly below at 12 and 36 months. This is consistent with a low-beta portfolio (on Sharpe ratio it ranks near the top).
- Momentum : Same as low volatility, below 50 everywhere and significantly below at 12 and 36 months


{% include plotly.html file="median_percentile_slope.html" height=470 title="whether holding the stocks longer helps a rule" %}



### Conclusion 

So, overall, to the question "Can simple rules beat the monkeys?":

- Over short holding periods (6 and 12 months), not really. None of the 3 strategies can be told apart from a random portfolio.
- Over 36 months, the results are better. However, we have to take into account survivorship bias, which will be discussed in [Part 3](#part-3-is-it-all-real-survivorship-bias).

Our simple strategies can beat random portfolios on some measures and horizons. However, this advantage looks more like compensation for risk exposure than genuine skill.


## Part 2: When do the rules win?

Does a rule’s edge over the monkeys depend on what the market does after we buy? We compared each rule with random portfolios bought on the same date and held for the same 6, 12 or 36 months. We call the percentage of monkeys a rule beats its **rank**. A rank of 70% means the rule beat 70% of the random portfolios in the corresponding time window.

### What does the market look like?


To tell whether the market rose or fell, we need a benchmark independent of our simulation. We used the [Fama–French daily factors](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html) to track what would have happened to 100 dollars invested in the US market on our first purchase date, with dividends reinvested.

{% include plotly.html file="market.html" height=380 title="The US market since 1990" caption="The index starts at 100. A level of 150 means the investment has grown by 50%." %}

{% include poll.html variant="margin" id="bear-market" question="When the market falls, which rule beats the most monkeys?" options="Momentum|Low volatility|Buy-the-dip" answer="2" reveal="**Low volatility.** Over 36 months, it beat 79.8% of the monkeys on average in falling markets and just 13.4% in rising markets." %}

The market followed a general upward trend since 1990, but two steep falls stand out. The first followed the bursting of the [dot-com bubble](#what-changed-during-the-dot-com-crash) in 2000 and continued into 2002. The second came during the [financial crisis of 2008](#how-did-the-portfolios-react-to-the-2008-market-crash), when Lehman Brothers collapsed, causing massive financial troubles around the world.

<details class="behind" markdown="1">
<summary><span class="behind-kind">Behind the maths</span> How did we build the market index?</summary>

The Fama–French series reports the market’s excess return and the risk-free rate in percentage points. We add them together and divide by 100 to get the daily market return, <i>r</i><sub>t</sub> = [(Mkt − RF)<sub>t</sub> + RF<sub>t</sub>] / 100.

We compound daily returns by multiplying the previous day’s wealth by (1 + <i>r</i><sub>t</sub>). Dividing each day’s wealth by its value at the first purchase close and multiplying by 100 gives us the index.

</details>

For each holding window, we divide the closing index level on the sale date by its level on the purchase date and subtract one. We call the window **bull** if that return is positive and **bear** if it is negative. A window can include a crash and still count as bull if the market recovers before we sell.

Falling markets were less common over longer holding periods in our sample. The market fell in 18 of 72 six-month windows (25%), 13 of 71 twelve-month windows (18%) and 10 of 66 three-year windows (15%).

<details class="behind">
<summary><span class="behind-kind">View chart</span> Detailed chart </summary>

{% include plotly.html file="purchase_regimes.html" height=315 title="Market direction by purchase date and holding period" %}

</details>

### Does market direction matter?


Each dot below represents one purchase date. Read across to see the market return over the holding period and up to see the share of monkeys the rule beat. The fitted line shows the linear trend. Spearman’s correlation (ρ) tells us whether higher market returns tend to go with higher or lower ranks.

{% include plotly.html file="market_scatter.html" height=480 title="Market returns and the share of monkeys beaten" caption="Choose a holding period to compare all three rules, or select one rule for a closer look." wide=true %}

**Low volatility** stands out at 12 months (ρ = −0.66) and even more at six months (ρ = −0.76), when falling market returns are more closely associated with higher ranks. This makes sense, as less volatile stocks tend to fall less when the market drops.

**Momentum** (ρ = +0.37) and **buy the dip** (ρ = +0.33) show weaker positive correlations. Depending on when we bought, the same rule could beat almost every monkey or almost none.

### How do bull and bear windows differ?

Start with **Mean** and **Return**. Each row compares the same rule over the same holding period in rising and falling markets. The dashed line marks 50%, where the rule beats half the monkeys.

{% include plotly.html file="bull_bear.html" height=630 title="How each rule ranks in bull and bear markets" caption="The mean averages the ranks across windows. The median is the middle rank. Choose By strategy to compare holding periods within each rule." %}

**Low volatility** shows the largest gap. Over 36 months, it beat an average of 79.8% of the monkeys in falling markets and just 13.4% in rising markets. In bear markets, it beat over half the monkeys on average across all holding periods. **Keep in mind that outperforming the monkeys does not necessarily mean making a profit. It may simply mean losing less.**

**Buy the dip** improved with time. In bull markets, its average rank rose from 53.6% at six months to 70.1% at three years. Given the market’s general upward trend, longer holding periods give last year’s losers more time to recover. Even in bear markets, its average rank reached 54.6% at three years.

**Momentum** barely cleared the halfway mark in its best case, averaging 51.2% over six months in bull markets. In bear markets, its average rank fell from 25.5% at six months to 3.2% at three years. Excluding firms that disappeared before 2020 may have spared the monkeys some costly picks, making them harder to beat. More on this in [Part 3](#part-3-is-it-all-real-survivorship-bias).

<div class="findings">
{% include finding.html n="03" value="79.8% vs 13.4%" trend="up" title="Low volatility shows the largest gap." text="Over 36 months, it beat 79.8% of the monkeys on average in falling markets and just 13.4% in rising markets." %}
{% include finding.html n="04" value="25.5% → 3.2%" trend="down" title="Momentum sinks in bear markets." text="Its average rank fell from 25.5% at six months to 3.2% at three years." %}
</div>

Now switch to **Sharpe ratio**. This measure compares excess return with the risk taken to earn it. Once we account for risk, low volatility beats more than half the monkeys on average even in bull markets, at all three holding periods. Its advantage in falling markets remains, but the gap between bull and bear markets narrows for all three strategies.

**Buy the dip** flips direction. Its average Sharpe rank is higher in bear markets than in bull markets across all holding periods. At 36 months in rising markets, its average rank drops from 70.1% on total return to 44.6% on the Sharpe ratio. This suggests that higher returns in bull markets come at the cost of taking on more risk.

### How much variation do the averages hide?

Averages alone may not tell the whole story. Each dot shows the total return rank for one window. We keep windows that overlap the [dot-com crash](#what-changed-during-the-dot-com-crash) or the [2008 financial crisis](#how-did-the-portfolios-react-to-the-2008-market-crash) and classify them by the market’s return over the full holding period.

{% include plotly.html file="bull_bear_raincloud_horizontal.html" height=532 title="The spread of ranks across purchase dates" caption="The black mark shows the median and the gold diamond shows the mean. The grey segment spans the middle half of the ranks, from the 25th to the 75th percentile." %}

At 12 months, buy the dip has a wide spread of ranks in bull markets. Low volatility in bear markets is more consistent, with ranks clustered near the top. Momentum performs particularly poorly over longer holding periods, with a median rank of just 0.1% in bear markets at 36 months.

The six-month view shows why the distinction between mean and median matters. In bear markets, buy the dip beat 33.5% of the monkeys on average, yet its median rank was only 1.3%. Momentum shows a similar split, with a mean of 25.5% and a median of 1.8%. A few strong windows pulled both averages up, masking how poorly these strategies typically performed.

### So what do we retain ?

In bull markets, the monkeys did about as well as any strategy over six months, but buying the dip gained an edge over longer periods. In bear markets, low volatility performed best, especially over longer holding periods. The catch is that we can’t predict which way the market will go, making it much harder to choose a strategy. As [Part 3](#part-3-is-it-all-real-survivorship-bias) shows, survivorship bias also limits how far we can generalise these results.

### Is it statistically significant?

A thousand monkeys help us measure how well a rule did on one purchase date. They can’t give us a thousand different versions of 2008. We picked new portfolios every five months, so consecutive 12-month windows share about seven months of market history. One crash can affect several results.

We compared each rule’s average total return rank in bear and bull markets. A dot to the right of zero means the rule beat a larger share of the monkeys when the market fell. A dot to the left means it did better when the market rose.

{% include plotly.html file="bull_bear_significance.html" height=620 title="Differences in average rank between bear and bull markets" caption="Choose All windows and select a row to see both averages. The Holm p column accounts for all nine comparisons. Filled dots mark differences that pass the 5% threshold." %}

**Four of the nine differences were statistically significant.** Low volatility ranked higher in bear markets at all three horizons. At 12 months, it beat **87.5%** of the monkeys on average when the market fell, compared with **26.1%** when it rose. That’s a gap of **61.4 percentage points**.

Does that gap survive if we remove the overlap? Switch to **Non-overlapping windows**. Keeping every third purchase spaces our 12-month portfolios 15 months apart. Depending on which of the first three purchases we start with, low volatility’s gap ranges from **+49.0 to +70.3 points**. The size changes, but the direction stays the same.

**Momentum** ranked lower in bear markets. Only the 36-month gap of **−36.0 points** passed the test. At 6 and 12 months, both adjusted p-values were 0.056, just above 0.05. For **buy the dip**, none of the three gaps passed the test.

<div class="findings">
{% include finding.html n="05" value="4 of 9" trend="flat" title="Four of the nine differences were statistically significant." text="Low volatility at all three horizons, momentum at 36 months." %}
</div>

<details class="behind" markdown="1">
<summary><span class="behind-kind">Behind the maths</span> Why can a line miss zero while its dot stays hollow?</summary>

Each line shows a 95% confidence interval for one comparison. We used Newey–West standard errors to account for the way results from nearby purchases can move together. We included up to 2, 3 and 8 previous purchase dates for the 6-, 12- and 36-month tests, respectively.

With three rules and three holding periods, we have nine chances to flag a difference by accident. Holm’s correction accounts for all nine tests. For 12-month momentum, the p-value rose from 0.011 to 0.056 after adjustment, so the dot stays hollow. At 6 and 12 months, changing how many nearby purchases we included in the uncertainty estimate could move momentum across the 5% threshold.

In the non-overlapping view, each dot shows the gap for one starting schedule with both bull and bear windows. The line spans the smallest and largest gaps across those schedules.

</details>

How much of this pattern comes from just two downturns? All ten three-year bear windows included trading days in either [2002](#what-changed-during-the-dot-com-crash) or [2008](#how-did-the-portfolios-react-to-the-2008-market-crash). Once we set those years aside, we have no three-year bear windows left to compare. Let’s look at each crash separately.

### What changed during the dot-com crash?

The shaded band marks purchases whose holding periods included at least one trading day of the crash, from **March 2000 to December 2002**. At **12 months**, the band includes both 1999 purchases. Switch to **6 months** and they drop out because we sold before the crash began.

{% include plotly.html file="crisis_timeline_dotcom.html" height=480 title="Low volatility and momentum around the dot-com crash, 1999–2002" caption="Each point shows the share of monkeys beaten on total return. Hover over a purchase date to compare the rules. The dashed line marks 50%." %}

**Five months were enough to reverse the ranking.** With **12 months** selected, look at **2 August 1999**. Momentum beat **95.8%** of the monkeys and low volatility beat just **7.3%**. At the next purchase, on **3 January 2000**, momentum beat **none** and low volatility beat **77.4%**.

The market **rose 12.3%** over the year starting in August and **fell 14.2%** over the year starting in January. Both windows touched the crash, but only one ended with the market down.

<div class="findings">
{% include finding.html n="06" value="95.8% → 0%" trend="down" title="Five months were enough to reverse the ranking." text="Held 12 months, momentum beat 95.8% of the monkeys when bought on 2 August 1999, and none when bought on 3 January 2000." %}
</div>

### How did the portfolios react to the 2008 market crash?

This time we focus on **January to December 2008**. With **12 months** selected, follow the five shaded purchase dates. Three are in 2007 because those portfolios were still invested in 2008.

{% include plotly.html file="crisis_timeline_2008.html" height=480 title="Low volatility and momentum around the financial crisis, 2005–2010" caption="Hover over a date to compare the two rules. At 36 months, even the portfolio bought in January 2005 was still invested on the first trading day of 2008." %}

**Low volatility led on all five dates.** The market fell over each of those one-year windows. Low volatility beat **93.5%** of the monkeys on average, while momentum beat just **0.2%**. A rule can rank near the top simply by losing less than the monkeys.

Look at the last shaded purchase and the first one after it. Over the year following **2 October 2008**, low volatility beat **98.6%** of the monkeys. Over the year following **2 March 2009**, it beat **none**. Momentum went from 0% to 1.5%. The two lines came together because low volatility lost its lead while momentum stayed near the bottom.

At **36 months**, ten purchases in the chart overlap 2008. The market fell over the full three years in six of them. In those six, low volatility beat **94.1%** of the monkeys on average and momentum beat **5.4%**. These windows give us several views of the same crisis.

Momentum buys past winners, which may struggle when market trends change sharply. Low volatility may have picked stocks that lost less ground. To check either explanation, we’d need to look at what the portfolios held. That brings us back to the monkeys’ dartboard. **[Which companies were missing from it?](#the-companies-that-vanished)**

## Part 3: Is it all real? Survivorship bias

Our dataset has a blind spot: it only contains companies that were **still listed in April 2020**. Lehman Brothers, Enron or Blockbuster are simply not there. Every firm that went bankrupt, was delisted or was bought before 2020 has vanished from the data, and with it every bad ending. Both the monkeys and the rules only ever pick among the survivors.

How much does this flatter the returns of monkeys and strategies? To find out, we need a dataset that *did* keep the dead firms. Kenneth French publishes monthly portfolio returns built from all US stocks (NYSE, AMEX and NASDAQ), dead ones included. We rebuilt exactly the same portfolios with our survivors-only data: the gap between the two versions is the survivorship bias.

### The companies that vanished

{% include dartwall.html mode="survivors" %}

{% include plotly.html file="survivorship_firms.html" height=440 title="Going back in time, our data loses most of the market" source="results_RQ3_survivorship_bias.ipynb" section="1" %}

In 1990, French's data counts 5,357 US firms. Ours has only 905 stocks for that year: **at most 17% of the market**. The real market peaked at about 6,650 firms at the end of 1997, then lost half of them by 2020: the dot-com crash, the 2008 crisis, mergers and fewer new listings. None of the firms that disappeared along the way are in our data. Our count, on the other hand, grows steadily towards 2020, because survivors accumulate.

### Where the missing firms hide

Not all stocks are affected equally. Each month, we rank stocks into ten groups (deciles), either by their return over the past year or by how much their price moves (volatility), and compare the average return of each group in both datasets.

{% include plotly.html file="survivorship_deciles.html" height=440 title="Survivors look richer than the market really was" source="results_RQ3_survivorship_bias.ipynb" section="1" %}

The bias sits at the **extremes**. Among last year's losers, survivors earn 14.0% per year against 3.8% for all firms: **+10 points**. Among last year's winners, 25.8% against 15.3%: **+11 points**. In the middle deciles, the two datasets differ by only 0 to 2 points. This makes sense: the firms that crash and disappear are mostly found among the big losers, and many past stars later fall and vanish too.

Switch to volatility and the most volatile stocks show the largest gap of all (+13 points). The calmest stocks are the only group where survivors do *worse* than the full market (−3 points).

### The further back, the bigger the problem

{% include plotly.html file="survivorship_start_year.html" height=450 title="The further back we start, the bigger the survivorship bias" source="results_RQ3_survivorship_bias.ipynb" section="2" %}

The filter "still listed in 2020" is harsh for 1990 and almost harmless for 2015. Start investing in 1990 and survivors inflate the returns of past losers and past winners by about 10 points per year until 2020. Start in 2010 and the gap falls to about 5 points for losers and 2 points for winners.

### Our rules shop exactly where the bias is


{% include plotly.html file="survivorship_shopping.html" height=660 title="The rules buy where the bias is, then their stocks drift back" source="results_RQ3_survivorship_bias.ipynb" section="5" wide=true %}

{% include poll.html variant="margin" id="falls-most" question="Once the dead firms are back, which rule falls the most?" options="Momentum|Low volatility|Buy-the-dip" answer="3" reveal="**Buy-the-dip.** Held 6 months, it went from beating 61% of the monkeys to only 20%." %}

Each row is one rule and one holding period. On the left, where the portfolio spends its time: momentum 83% in the winners decile, buy-the-dip 89% in the losers decile, low volatility 94% in the calmest decile, while the monkeys spread evenly, about 10% in each. So momentum and buy-the-dip sit right where the bias is largest, and low volatility in the only decile where it is negative.

Read down each group: the longer a portfolio is held, the more its stocks drift back towards the middle. After 36 months, momentum spends only 29% of its time among the winners and buy-the-dip 39% among the losers. Calm stocks stay calm.

On the right, the resulting bias per year: open circle for a random monkey, filled dot for the rule. The grey bar between them is the head start that survivor-only data gives the rule over the monkeys it is ranked against. Held for 6 months, momentum and buy-the-dip get about **+8.4% per year**, against +2.9% for the monkeys. Low volatility gets −2.3%: the data handicap it. None of the whiskers (95% confidence intervals) reaches the monkey's circle.

### So, does the verdict survive?

We now remove from every portfolio, rules and monkeys alike, the extra return its stocks owe to survivorship, and rank each rule among the 1000 monkeys again.

{% include plotly.html file="survivorship_verdict.html" height=500 title="Corrected for survivorship: who still beats the monkeys?" source="results_RQ3_survivorship_bias.ipynb" section="6" %}

- **Buy-the-dip falls the most.** Held 6 months, it went from beating 61% of the monkeys to only 20%. Held 36 months, from 88% to 73%. That last result was the only one of [Part 1](#part-1-can-simple-rules-beat-the-monkeys) clearly above the median monkey (95% confidence interval: 68 to 98). Once corrected, the interval becomes 28 to 93: it could be luck.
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
{% include finding.html n="07" value="+10 pts" trend="up" title="Survivors flatter the extremes." text="Among last year's losers, survivors earn 14.0% per year against 3.8% for all firms." %}
{% include finding.html n="08" value="61% → 20%" trend="down" title="Buy-the-dip falls the most." text="Held 6 months, it beats only 20% of the monkeys once corrected, instead of 61%." %}
{% include finding.html n="09" value="−2 pts" trend="down" title="The monkeys are not spared either." text="Corrected, the median monkey earns about two points less per year." %}
</div>

**In short:** buy-the-dip looked like the best rule, but much of its edge came from buying the losers that happened to survive. Once the dead firms are taken into account, no rule clearly beats the monkeys.


## Conclusion: so, can a monkey beat Wall Street?

{% include poll-recall.html id="opening-bet" text="At the start, you bet:" %}

At first glance, some rules seemed to work: buy-the-dip and momentum beat most monkeys over short holds, while low volatility did not. Yet none of them landed clearly in the [upper tail of what pure chance produces](#part-1-can-simple-rules-beat-the-monkeys), the bar we set for real skill. 

Looking closer, performance depended heavily on when we bought, how long we held and [whether the market rose or fell](#part-2-when-do-the-rules-win). Low volatility performed best in bear markets, beating 87.5% of the monkeys over 12 months when the market fell, compared to only 26.1% when it rose. Keep in mind that this could simply mean losing less. Momentum struggled particularly in long downturns, while buy-the-dip benefited from longer holding periods in rising markets. Once we accounted for risk, however, low volatility outperformed more than half the monkeys on average even in bull markets. Only four of the nine differences between bull and bear markets were statistically significant. These were low volatility across all three holding periods and momentum over 36 months. The catch? We cannot predict which way the market will go. Moreover, all our three-year bear markets overlapped with either the [dot-com crash](#what-changed-during-the-dot-com-crash) or the [2008 financial crisis](#how-did-the-portfolios-react-to-the-2008-market-crash), limiting how far we can generalise these findings.

Accounting for [survivorship bias](#part-3-is-it-all-real-survivorship-bias) further changed the picture. Buy-the-dip dropped from beating 61% of the monkeys to only 20% at 6 months, momentum fell to between 4% and 17%, and low volatility stayed near the middle of the pack. The only edge left, buy-the-dip over 36 months, has a confidence interval so wide that it could easily be luck.

{% include verdict.html %}

**So, can a monkey beat Wall Street?** Against these three rules, it at least holds its own. None of the three strategies clearly beats random picking once failed companies are included. Each strategy has its strengths and weaknesses, and knowing which one to pick would require knowing what the market will do next. Perhaps the biggest lesson is about the data itself. A backtest can only be as honest as its dataset, and forgetting the companies that failed can make investing look much easier than it actually is.


*Curious about the methods? Everything (code, statistical tests, details) is in our [GitHub repository](https://github.com/epfl-ada/ada2026-ada-2026-project-group-93).*
