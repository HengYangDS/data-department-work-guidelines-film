# Scene 01's layout sheet

Every element of the released scene 01, the word that says it (segment 01's anchors, zh and en), the box its place is
derived from, and the relation it stands in. This sheet is the pass's input: the code composes these boxes and
relations through `picture/film/layout.js` and draws each mark at the box it is given. An element with no anchor word
is cut before the render (T-13, 2026-12-05).

## Box sources

| source | what measures it                                                                                                                                                                                             |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| name   | `measure(word)` by its line, at the name size; its height is the label size times the leading                                                                                                                |
| mark   | the mark module exports its intrinsic box (a person 52×72 at size 1, a document 58×74, a table 80×56, a gear 44×44, a balance 68×60, a fact 64×64, a record 68×88, an extension tag `measure(延伸)+32` × 44) |
| card   | the backtest card's own content: its name's line plus the curve's rise, at the card's padding                                                                                                                |
| chart  | its band: the chart's plot takes the band's width and derives `x0`, `x1`, `axis`, `cy` from it                                                                                                               |
| wave   | the signal's drawn extent (330 × 150), the work stage's focus                                                                                                                                                |

## caseStage

| element                                             | anchor (zh / en)                                                                    | box                  | relation                                                          |
| --------------------------------------------------- | ----------------------------------------------------------------------------------- | -------------------- | ----------------------------------------------------------------- |
| researcher, person mark + name                      | researcher 研究员 / researcher                                                      | mark + name, one gap | column, centred on the stage's centre line                        |
| chart, axes + published + corrected + republication | prices 历史价格数据 / historical prices                                             | chart band           | row with the card, one gap, the row centred                       |
| chart name 历史价格 / Historical prices             | prices                                                                              | name                 | attached to the chart's top-left                                  |
| backtest card + name 回测 / Backtest + curve        | backtest 回测 / backtests                                                           | card                 | the chart row's right cell                                        |
| 看上去很好 / Looks strong                           | strong 看上去很好 / looks strong                                                    | name                 | attached under the card, centred                                  |
| vendor, document + name                             | vendor 数据供应商 / data vendor                                                     | mark + name, one gap | column, at the frame's left edge, its top on the chart's top line |
| 更正 / Corrected                                    | corrected 更正了 / corrected                                                        | name                 | attached above the corrected stretch's top                        |
| republication mark + 重新发布 / Republished         | republished 重新发布 / republished                                                  | mark + name, one gap | on the time axis, after the stretch                               |
| rust link, chart → card                             | used 更正后重新发布的这一份 / the corrected, republished prices                     | a link               | from the chart's right to the card's middle                       |
| illustrative beats + frame mark                     | illustrative 指南里的一个说明性例子 / the guidelines' own illustration              | beat marks           | on the researcher's mark and the chart's mark                     |
| extension tag 延伸 / Extension                      | where 指南没有讲到的地方 / where they leave it open; extended 作了延伸 / extends it | tag                  | attached to the card's top-right                                  |

## thenStage

| element                                                        | anchor                                                                                   | box                           | relation                                                                                                                                                             |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| chart held whole (axes, published, corrected, republication)   | prices (carried)                                                                         | chart band, the stage's width | fills the stage frame                                                                                                                                                |
| pulse on the published history                                 | department 数据部门的工作 / The Data Department                                          | the published path            | drawn on the chart                                                                                                                                                   |
| decisions bracket + 决策 / Decisions                           | decisions 更正之前作出的决策 / decisions made before the correction                      | bracket + name                | under the time axis, spanning the decisions' times; the name is the bracket's own, not the spoken clause (Decision 3)                                                |
| open places (rings + stems) + 当时可得 / Available then        | each-time 每个决策时刻 / each decision time; available 可以获得的数值 / values available | rings at each decision's time | one column per decision time, above both curves; the name is the marks' own, not the spoken clause (Decision 3); the ring the name stands over arrives with the name |
| today's series name 更正后的序列 / The corrected series + link | today 今天这份更正后的序列 / Today's corrected series                                    | name + link                   | attached right of the last open place, joined down to the series; the spoken 今天 stays with the caption (Decision 3)                                                |
| refusal line + cross                                           | then 当时能够知道什么 / what was knowable then                                           | line + cross                  | from the series name to the open places                                                                                                                              |

## workStage

The stage is centred on the stage middle (`STAGE_MIDDLE`, y 510) by its whole height (Decision 6).

| element                            | anchor                                                                                     | box                                                            | relation                                                                                                                                  |
| ---------------------------------- | ------------------------------------------------------------------------------------------ | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| signal wave + 信号 / Signals       | signals 信号 / signals: the stage cuts in on it                                            | wave (the focus) + name, one gap                               | column, centred on the stage's centre line, above the outputs                                                                             |
| way and rail                       | signals (the way draws at the cut); each branch grows out of the way and down to its output on the quality that precedes it, else at the cut | from the name to the rail; the rail spans the outputs' centres | the way on the centre line; the rail one declared gap under the name; one branch per output, its foot above the output's mark                |
| 判断 / Judgments, balance mark     | judgments 判断 / judgments                                                                 | mark (1.5×) + name, one gap                                    | first cell of the outputs row, on its pitch                                                                                               |
| 数据资产 / Data assets, table mark | assets 数据资产 / data assets                                                              | mark (1.5×) + name, one gap                                    | second cell, its centre under the way                                                                                                     |
| 行动 / Actions, gear mark          | actions 行动 / actions                                                                     | mark (1.5×) + name, one gap                                    | third cell                                                                                                                                |
| bracket over the three             | explained / checked / relied / limits (the clause)                                         | the outputs row's width plus one side pad each end             | whole from the cut, holding the stage's extent while its outputs wait for their names; the clause stays with the caption (**Decision 4**) |
| the outputs' places                | —                                                                                          | each mark at PLACE (0.3)                                       | stand from the cut, so the stage's box holds before the first output is named                                                             |

## fourStage

The stage is centred on the stage middle by its whole height (Decision 6).

| element                                                                  | anchor                                                        | box                                                                                           | relation                                                                 |
| ------------------------------------------------------------------------ | ------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| guidelines document + 数据部门工作指南 / Data Department Work Guidelines | guidelines 数据部门工作指南 / Data Department Work Guidelines | document (the focus, 160 × 200) + name, at the gap that clears the beat's ring                | column, centred                                                          |
| rule + beat                                                              | apart 分清 / tell apart                                       | the rule spans the four columns' slots; the beat rings the document 15 px outside its corners | the name stands 13 px clear of the ring; the rule and the columns follow |
| 事实 / Facts, fact mark                                                  | facts 事实 / facts                                            | mark (1.5×) + name, one gap                                                                   | first cell of the four-column row, on its pitch                          |
| 责任 / Responsibility, person mark                                       | responsibility 责任 / responsibility                          | mark (1.5×) + name, one gap                                                                   | second cell                                                              |
| 行动 / Action, gear mark                                                 | action 行动 / action                                          | mark (1.5×) + name, one gap                                                                   | third cell                                                               |
| 证据 / Evidence, record mark                                             | evidence 证据 / evidence                                      | mark (1.5×) + name, one gap                                                                   | fourth cell                                                              |
| dividers                                                                 | each with its column                                          | from the rule to the names' foot                                                              | midway between neighbouring columns' centres                             |
| the columns' places                                                      | —                                                             | each mark at PLACE (0.3)                                                                      | stand from the cut, so the stage's box holds while the document is named |

## What the code conversion does

1. Each mark module gains its intrinsic box (`box` export), so a scene can compose it without knowing its drawing.
2. `nameText` calls take the name's box and draw inside it, so no scene passes a name's x or y.
3. Each stage builds its relations with `row`, `column`, `place`; the stage frame (margins) and the declared gaps are
   the only numbers left, and they are declared once per stage.
4. The two text decisions are already recorded in the code (Decisions 3 and 4).
