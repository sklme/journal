let renderQueue: Promise<void> = Promise.resolve()
let nextId = 0
const fontFamily = 'Inter, system-ui, "PingFang SC", "Microsoft YaHei", sans-serif'

function diagramColors(dark: boolean) {
  const background = dark ? '#1b1b1f' : '#ffffff'
  const text = dark ? '#e6ebf2' : '#24272b'
  const line = dark ? '#a2acb9' : '#747980'
  const border = dark ? '#49637e' : '#cfdae4'
  const blue = dark ? '#31588a' : '#91c4ff'
  const green = dark ? '#246450' : '#78d5b0'
  const amber = dark ? '#875726' : '#ffd085'
  const primaryColor = dark ? '#203958' : '#e5f2ff'

  return {
    darkMode: dark,
    background,
    fontSize: '15px',
    primaryColor,
    primaryBorderColor: border,
    primaryTextColor: dark ? '#b5d9ff' : '#00539e',
    secondaryColor: dark ? '#233f35' : '#e3f4e7',
    secondaryTextColor: text,
    tertiaryColor: dark ? '#242831' : '#f6f8fb',
    tertiaryBorderColor: border,
    tertiaryTextColor: text,
    textColor: text,
    lineColor: line,
    arrowheadColor: line,
    edgeLabelBackground: background,
    actorBkg: dark ? '#243d60' : '#e1edff',
    actorBorder: dark ? '#699fe5' : '#5096ff',
    actorTextColor: text,
    actorLineColor: dark ? '#858e9d' : '#979a9e',
    signalColor: line,
    signalTextColor: text,
    sequenceNumberColor: background,
    noteBkgColor: background,
    noteBorderColor: dark ? '#63b887' : '#65b97b',
    noteTextColor: text,
    cScale0: blue,
    cScale1: green,
    cScale2: amber,
    cScale3: dark ? '#554579' : '#cebaff',
    cScale4: blue,
    venn1: '#5096eb',
    venn2: '#53b784',
    venn3: '#ecaa46',
    radar: { graticuleColor: border, axisLabelFontSize: 14, legendFontSize: 14 },
    git0: blue,
    git1: green,
    branchLabelColor: text,
    packet: {
      startByteColor: text,
      endByteColor: text,
      labelColor: text,
      titleColor: text,
      blockStrokeColor: border,
      blockFillColor: primaryColor
    },
    altSectionBkgColor: background,
    gridColor: border,
    activeTaskBkgColor: blue,
    activeTaskBorderColor: blue,
    doneTaskBkgColor: green,
    doneTaskBorderColor: green,
    critBkgColor: amber,
    critBorderColor: amber,
    pie1: blue,
    pie2: green,
    pie3: amber,
    pieStrokeColor: background,
    pieOuterStrokeColor: background,
    pieTitleTextSize: '18px',
    xyChart: {
      plotColorPalette: dark ? '#579cec,#ffbe70,#52c9a3,#c5a4ff' : '#80b7f7,#bd570d,#239579,#8662c8'
    }
  }
}

export function renderMermaid(code: string, dark: boolean): Promise<string> {
  // Mermaid configuration is global, so keep theme setup and rendering together.
  const result = renderQueue.then(async () => {
    const { default: mermaid } = await import('mermaid')
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      htmlLabels: false,
      suppressErrorRendering: true,
      theme: 'base',
      look: 'classic',
      fontFamily,
      fontSize: 14,
      themeVariables: diagramColors(dark),
      themeCSS: `
        .actor-line { stroke-width: 1.25px; }
        .messageLine0, .messageLine1 { stroke-width: 1.25px; }
        .architecture-groups > .node-bkg { stroke: currentColor; }
        .mindmap-node > circle + .label text { text-anchor: middle; }
      `,
      gantt: { useWidth: 660, rightPadding: 92, useMaxWidth: false, fontSize: 13, sectionFontSize: 13 },
      packet: { bitWidth: 20, useMaxWidth: false },
      timeline: { leftMargin: 24 },
      journey: { leftMargin: 85, width: 110, taskMargin: 26, diagramMarginX: 20 },
      flowchart: {
        useMaxWidth: false,
        curve: 'rounded',
        minNodeWidth: 80,
        padding: 12,
        nodeSpacing: 28,
        rankSpacing: 48,
        wrappingWidth: 200
      },
      sequence: {
        useMaxWidth: false,
        diagramMarginX: 12,
        actorMargin: 34,
        width: 114,
        height: 44,
        messageMargin: 30,
        actorFontFamily: fontFamily,
        messageFontFamily: fontFamily,
        noteFontFamily: fontFamily,
        actorFontSize: 14,
        messageFontSize: 14,
        noteFontSize: 14
      }
    })
    const { svg } = await mermaid.render(`journal-mermaid-${nextId++}`, code)
    return svg
  })

  // A malformed diagram must not prevent subsequent diagrams from rendering.
  renderQueue = result.then(() => {}, () => {})
  return result
}
