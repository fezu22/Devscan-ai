export class QualityAnalyzer {
  constructor() {
    this.metrics = {
      functionLength: { max: 50, severity: 'medium' },
      fileLength: { max: 500, severity: 'low' },
      nestingDepth: { max: 4, severity: 'medium' },
      parameterCount: { max: 5, severity: 'low' }
    }
  }

  analyze(files) {
    const results = []

    for (const file of files) {
      try {
        const content = file.content || ''
        const issues = this.analyzeFile(file.path, content)
        results.push(...issues)
      } catch (error) {
        console.error(`Error analyzing ${file.path}:`, error)
      }
    }

    return results
  }

  analyzeFile(filePath, content) {
    const issues = []

    // Check file length
    const lines = content.split('\n')
    if (lines.length > this.metrics.fileLength.max) {
      issues.push({
        type: 'fileLength',
        severity: this.metrics.fileLength.severity,
        file: filePath,
        line: 1,
        message: `File too long (${lines.length} lines). Consider refactoring.`,
        code: `${lines.length} lines`
      })
    }

    // Check function length
    const functionRegex = /(?:function\s+(\w+)|(?:const|let|var)\s+(\w+)\s*=\s*(?:async\s*)?\([^)]*\)\s*=>)/g
    let match
    
    while ((match = functionRegex.exec(content)) !== null) {
      const funcName = match[1] || match[2]
      const startIndex = match.index
      
      // Find function end
      let braceCount = 0
      let inFunction = false
      let endIndex = startIndex
      
      for (let i = startIndex; i < content.length; i++) {
        if (content[i] === '{') {
          braceCount++
          inFunction = true
        } else if (content[i] === '}') {
          braceCount--
        }
        
        if (inFunction && braceCount === 0) {
          endIndex = i
          break
        }
      }
      
      const funcContent = content.substring(startIndex, endIndex + 1)
      const funcLines = funcContent.split('\n').length
      
      if (funcLines > this.metrics.functionLength.max) {
        const lineNumber = content.substring(0, startIndex).split('\n').length
        issues.push({
          type: 'functionLength',
          severity: this.metrics.functionLength.severity,
          file: filePath,
          line: lineNumber,
          message: `Function '${funcName}' is too long (${funcLines} lines)`,
          code: `function ${funcName}() { ... }`
        })
      }
    }

    // Check nesting depth
    const linesArray = content.split('\n')
    for (let i = 0; i < linesArray.length; i++) {
      const line = linesArray[i]
      const indentLevel = line.search(/\S/)
      
      if (indentLevel > this.metrics.nestingDepth.max * 2) {
        issues.push({
          type: 'nestingDepth',
          severity: this.metrics.nestingDepth.severity,
          file: filePath,
          line: i + 1,
          message: 'Deep nesting detected. Consider refactoring.',
          code: line.trim()
        })
      }
    }

    return issues
  }
}

export const qualityAnalyzer = new QualityAnalyzer()
