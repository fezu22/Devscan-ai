import { promises as fs } from 'fs'
import { join, extname } from 'path'
import { v4 as uuidv4 } from 'uuid'
import AdmZip from 'adm-zip'
import simpleGit from 'simple-git'

const ALLOWED_EXTENSIONS = [
  '.js', '.jsx', '.ts', '.tsx', '.py', '.java', '.go',
  '.php', '.rb', '.html', '.css', '.scss', '.sass',
  '.json', '.md', '.yml', '.yaml', '.xml', '.sql'
]
const MAX_FILE_SIZE = 50 * 1024 * 1024

export class FileProcessor {
  constructor() {
    this.tempDir = join(process.cwd(), 'temp')
  }

  async processZipFile(buffer, originalName) {
    const scanId = uuidv4()
    const extractPath = join(this.tempDir, scanId)

    if (buffer.length > MAX_FILE_SIZE) {
      throw new Error('File too large. Maximum size is 50MB.')
    }

    const zip = new AdmZip(buffer)
    const entries = zip.getEntries()
    const extractedFiles = []

    for (const entry of entries) {
      if (entry.isDirectory) continue
      if (entry.entryName.includes('..')) continue
      if (!this.isAllowedExtension(entry.entryName)) continue

      const entryPath = join(extractPath, entry.entryName)
      zip.extractEntryTo(entry, extractPath, false, true)

      extractedFiles.push({
        path: entry.entryName,
        fullPath: entryPath,
        size: entry.header.size
      })
    }

    return {
      scanId,
      extractPath,
      files: extractedFiles,
      totalFiles: extractedFiles.length,
      originalName
    }
  }

  async cloneRepository(repoUrl, branch = 'main') {
    const scanId = uuidv4()
    const clonePath = join(this.tempDir, scanId)

    const git = simpleGit({
      baseDir: clonePath,
      maxConcurrentProcesses: 1
    })

    await git.clone(repoUrl, '.', ['--depth', '1', '--branch', branch])

    const files = await this.getFilesRecursively(clonePath)

    return {
      scanId,
      clonePath,
      files,
      totalFiles: files.length,
      repoUrl,
      branch
    }
  }

  async getFilesRecursively(dir, baseDir = dir) {
    const files = []
    const entries = await fs.readdir(dir, { withFileTypes: true })

    for (const entry of entries) {
      const fullPath = join(dir, entry.name)
      const relativePath = fullPath.replace(baseDir, '').replace(/^\\//, '')

      if (entry.name.startsWith('.') ||
          ['node_modules', 'vendor', 'dist', 'build', '.git'].includes(entry.name)) {
        continue
      }

      if (entry.isDirectory()) {
        files.push(...await this.getFilesRecursively(fullPath, baseDir))
      } else if (this.isAllowedExtension(entry.name)) {
        const stats = await fs.stat(fullPath)
        files.push({
          path: relativePath,
          fullPath,
          size: stats.size
        })
      }
    }

    return files
  }

  isAllowedExtension(filename) {
    const ext = extname(filename).toLowerCase()
    return ALLOWED_EXTENSIONS.includes(ext) ||
           ['Dockerfile', 'Makefile', '.gitignore'].includes(filename)
  }

  detectLanguage(filename) {
    const ext = extname(filename).toLowerCase()
    const langMap = {
      '.js': 'javascript',
      '.jsx': 'javascript',
      '.ts': 'typescript',
      '.tsx': 'typescript',
      '.py': 'python',
      '.java': 'java',
      '.go': 'go',
      '.php': 'php',
      '.rb': 'ruby',
      '.html': 'html',
      '.css': 'css',
      '.scss': 'scss'
    }
    return langMap[ext] || 'unknown'
  }

  async cleanup(path) {
    try {
      await fs.rm(path, { recursive: true, force: true })
    } catch (error) {
      console.error('Cleanup error:', error)
    }
  }
}

export const fileProcessor = new FileProcessor()
