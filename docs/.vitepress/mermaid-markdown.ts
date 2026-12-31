import type { MarkdownRenderer } from 'vitepress'

export function configureMermaid(md: MarkdownRenderer): void {
  const defaultFence = md.renderer.rules.fence

  md.renderer.rules.fence = (tokens, index, options, env, self) => {
    const token = tokens[index]!
    const info = token.info.trim()
    if (info.split(/\s+/)[0] === 'mermaid') {
      const code = md.utils.escapeHtml(JSON.stringify(token.content))
      const diagram = `<MermaidDiagram :code="${code}" />\n`
      if (info !== 'mermaid example' || !defaultFence) return diagram

      const example: typeof token = Object.create(token)
      example.info = 'markdown'
      example.content = ['```mermaid', token.content.trimEnd(), '```', ''].join('\n')
      const source = defaultFence([example], 0, options, env, self)
      return `${diagram}<details class="details custom-block"><summary>查看并复制 Markdown</summary>${source}</details>\n`
    }

    return defaultFence
      ? defaultFence(tokens, index, options, env, self)
      : self.renderToken(tokens, index, options)
  }
}
