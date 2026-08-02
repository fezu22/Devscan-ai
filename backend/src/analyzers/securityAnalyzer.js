export class SecurityAnalyzer {
  constructor() {
    this.issues = []
    this.patterns = {
      sqlInjection: {
        pattern: /(SELECT|INSERT|UPDATE|DELETE|DROP|UNION).*\$\{|.*\$\{.*\}.*(SELECT|INSERT|UPDATE|DELETE)/i,
        severity: 'high',
        message: 'Potential SQL injection vulnerability'
      },
      xss: {
        pattern: /innerHTML\s*=|document\.write\s*\(|eval\s*\(/i,
        severity: 'high',
        message: 'Potential XSS vulnerability'
      },
      hardcodedSecrets: {
        pattern: /(api[_-]?key|secret|password|token)\s*=\s*['"][^'"]+['"]/i,
        severity: 'critical',
        message: 'Hardcoded secret or API key detected'
      },
      weakCrypto: {
        pattern: /(md5|sha1)\s*\(/i,
        severity: 'medium',
        message: 'Weak cryptographic function detected'
      }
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

    for (const [type, config] of Object.entries(this.patterns)) {
      const matches = content.matchAll(config.pattern)
      
      for (const match of matches) {
        const lineNumber = content.substring(0, match.index).split('\n').length
        
        issues.push({
          type,
          severity: config.severity,
          file: filePath,
          line: lineNumber,
          message: config.message,
          code: match[0].substring(0, 100)
        })
      }
    }

    return issues
  }
}

export const securityAnalyzer = new SecurityAnalyzer()
