"""Plotly theme for the data story "Can a monkey beat Wall Street?".

Dark trading-board look that matches the website (assets/css/story.scss).

How to use it (copy this file next to your notebook or into src/):

    from plotly_theme import apply_theme, save_figure, RULE_COLORS
    apply_theme()                                   # once, before making figures
    save_figure(fig, "assets/figures/my_plot.html")  # instead of fig.write_html(...)

Then in index.md:  {% include plotly.html file="my_plot.html" height=500 title="..." %}
(use the same height as the figure, 500 px by default).

Colour rules (Okabe-Ito palette, safe for colour-blind readers, same as Jonathan's figures):
- Each rule always keeps its colour (RULE_COLORS), in every figure:
  momentum = vermilion, low volatility = blue, buy-the-dip = bluish green.
- The monkeys are the grey baseline (MONKEY_COLOR, MONKEY_BAND for the 5-95% band).
- Up/down (GAIN/LOSS) is sky blue vs orange, never green vs red,
  always with a sign or label.
- Percentiles among the monkeys: PERCENTILE_DIVERGING (orange < 50 < sky blue)
  or PERCENTILE_SEQUENTIAL (dark = few monkeys beaten, light = many).
- Always keep a legend (or direct labels) so colour is never the only cue.
"""

import plotly.graph_objects as go
import plotly.io as pio

# ---------------------------------------------------------------------------
# Colours (same values as the website)
# ---------------------------------------------------------------------------
SURFACE = "#111712"      # chart background (website board colour)
GROUND = "#0a0e0b"       # page background
GRID = "#2a382e"         # gridlines
AXIS = "#3a4a3e"         # zero line and axis lines
TEXT = "#e7ede4"         # titles, values (15:1 on SURFACE)
TEXT_2 = "#a9b9ab"       # tick labels, notes (8.8:1)
BANANA = "#F0E442"       # highlight / annotations, Okabe-Ito yellow (13.7:1)

# The three rules: Okabe-Ito colours, as in Jonathan's figures (tests/resultQ3_V3.ipynb).
RULE_COLORS = {
    "Momentum": "#D55E00",        # vermilion
    "Low volatility": "#0072B2",  # blue
    "Buy-the-dip": "#009E73",     # bluish green
}

# The monkeys: neutral grey, so the rules stand out against chance.
MONKEY_COLOR = "#8a978c"                 # median monkey line (6:1)
MONKEY_BAND = "rgba(138, 151, 140, 0.22)"  # 5%-95% band fill

# Up / down (returns, gains and losses). Pair with a +/- sign or a label.
GAIN = "#56B4E9"   # sky blue
LOSS = "#E69F00"   # orange

# Percentile among the monkeys, 0-100. Midpoint 50 = the median monkey.
PERCENTILE_DIVERGING = [
    [0.0, "#E69F00"],   # loses to most monkeys (orange)
    [0.5, "#383838"],   # same as the median monkey
    [1.0, "#56B4E9"],   # beats most monkeys (sky blue)
]
PERCENTILE_SEQUENTIAL = [  # one hue, dark (low) to light (high) on a dark page
    [0.0, "#0b2a45"],
    [0.25, "#0f4673"],
    [0.5, "#0072B2"],
    [0.75, "#56B4E9"],
    [1.0, "#cde8f7"],
]

FONT = '"Atkinson Hyperlegible Next", "Atkinson Hyperlegible", system-ui, sans-serif'
FONT_LINK = ('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?'
             'family=Atkinson+Hyperlegible+Next:wght@400;700&display=swap">')


# ---------------------------------------------------------------------------
# Template
# ---------------------------------------------------------------------------
def _axis():
    return dict(
        gridcolor=GRID, gridwidth=1,
        zerolinecolor=AXIS, zerolinewidth=1,
        linecolor=AXIS, showline=False,
        ticks="", tickfont=dict(color=TEXT_2, size=13),
        title=dict(font=dict(color=TEXT_2, size=14), standoff=12),
        automargin=True,
    )


def _template():
    t = go.layout.Template()
    t.layout = go.Layout(
        paper_bgcolor=SURFACE,
        plot_bgcolor=SURFACE,
        font=dict(family=FONT, color=TEXT, size=14),
        title=dict(font=dict(size=19, color=TEXT), x=0, xref="paper", xanchor="left", y=0.97),
        colorway=list(RULE_COLORS.values()) + [MONKEY_COLOR],
        margin=dict(l=64, r=24, t=72, b=56),
        xaxis=_axis(),
        yaxis=_axis(),
        legend=dict(
            orientation="h", x=0, xanchor="left", y=1.02, yanchor="bottom",
            bgcolor="rgba(0,0,0,0)", font=dict(color=TEXT, size=13),
            itemclick="toggle", itemdoubleclick="toggleothers",
        ),
        hovermode="closest",
        hoverlabel=dict(bgcolor=GROUND, bordercolor=AXIS,
                        font=dict(family=FONT, color=TEXT, size=13)),
        coloraxis=dict(colorbar=dict(outlinewidth=0, tickfont=dict(color=TEXT_2),
                                     title=dict(font=dict(color=TEXT_2)))),
        colorscale=dict(sequential=PERCENTILE_SEQUENTIAL,
                        diverging=PERCENTILE_DIVERGING),
        updatemenudefaults=dict(bgcolor=GROUND, bordercolor=AXIS, borderwidth=1,
                                font=dict(color=TEXT, size=13), active=0),
        sliderdefaults=dict(bgcolor=GRID, bordercolor=AXIS, activebgcolor=BANANA,
                            font=dict(color=TEXT_2, size=12), tickcolor=AXIS,
                            currentvalue=dict(font=dict(color=TEXT, size=14))),
        annotationdefaults=dict(font=dict(color=TEXT_2, size=13), arrowcolor=TEXT_2),
        shapedefaults=dict(line=dict(color=AXIS)),
    )
    # Thin marks: 2 px lines, 8 px markers ringed with the background,
    # a 2 px background gap between bars.
    t.data.scatter = [go.Scatter(line=dict(width=2),
                                 marker=dict(size=8, line=dict(width=2, color=SURFACE)))]
    t.data.bar = [go.Bar(marker=dict(line=dict(width=2, color=SURFACE)))]
    t.data.histogram = [go.Histogram(marker=dict(color=MONKEY_COLOR,
                                                 line=dict(width=1, color=SURFACE)))]
    t.data.heatmap = [go.Heatmap(colorscale=PERCENTILE_SEQUENTIAL, xgap=1, ygap=1)]
    t.data.violin = [go.Violin(line=dict(width=2))]
    return t


def apply_theme():
    """Register the "monkey" template and make it the default for new figures."""
    pio.templates["monkey"] = _template()
    pio.templates.default = "monkey"


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------
def add_monkey_band(fig, x, low, high, median=None, name="Monkeys (5%-95%)"):
    """Grey band for the monkeys' 5%-95% range, plus an optional median line."""
    fig.add_trace(go.Scatter(x=list(x) + list(x)[::-1], y=list(high) + list(low)[::-1],
                             fill="toself", fillcolor=MONKEY_BAND, line=dict(width=0),
                             hoverinfo="skip", name=name))
    if median is not None:
        fig.add_trace(go.Scatter(x=x, y=median, mode="lines", name="Median monkey",
                                 line=dict(color=MONKEY_COLOR, width=2, dash="dot")))
    return fig


def save_figure(fig, path, height=None):
    """Write the figure as a standalone HTML file for {% include plotly.html %}.

    Loads plotly.js from the CDN, loads the font and paints the page background,
    so the figure looks the same inside the website's iframe.
    """
    if height is not None:
        fig.update_layout(height=height)
    html = fig.to_html(
        include_plotlyjs="cdn", full_html=True,
        config={"displaylogo": False, "responsive": True},
        default_height="100%", default_width="100%",
    )
    head = (FONT_LINK + f"<style>html,body{{margin:0;height:100%;background:{SURFACE};}}</style>")
    html = html.replace("<head>", "<head>" + head, 1)
    with open(path, "w", encoding="utf-8") as f:
        f.write(html)
    return path


if __name__ == "__main__":
    # Quick preview: python3 plotly_theme.py  ->  writes theme_preview.html here.
    apply_theme()
    years = list(range(1990, 2021))
    demo = go.Figure()
    add_monkey_band(demo, years, [100 + 4 * i for i in range(31)],
                    [100 + 9 * i for i in range(31)], [100 + 6 * i for i in range(31)])
    for k, (rule, color) in enumerate(RULE_COLORS.items()):
        demo.add_trace(go.Scatter(x=years, y=[100 + (5 + k) * i for i in range(31)],
                                  name=rule, line=dict(color=color)))
    demo.update_layout(title="Theme preview (made-up numbers)",
                       xaxis_title="Year", yaxis_title="Value")
    print(save_figure(demo, "theme_preview.html", height=500))
