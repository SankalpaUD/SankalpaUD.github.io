import { execSync } from 'node:child_process'
import { existsSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const skipBuild = process.argv.includes('--skip-build')
const rootDir = process.cwd()
const distDir = resolve(rootDir, 'dist')
const distGitDir = resolve(distDir, '.git')

function run(command, cwd = rootDir) {
  execSync(command, { cwd, stdio: 'inherit' })
}

function readGitConfig(key, fallback) {
  try {
    const value = execSync(`git config --get ${key}`, {
      cwd: rootDir,
      encoding: 'utf8',
    }).trim()
    return value || fallback
  } catch {
    return fallback
  }
}

const originUrl = execSync('git remote get-url origin', {
  cwd: rootDir,
  encoding: 'utf8',
}).trim()

if (!originUrl) {
  throw new Error('Missing git remote "origin". Add it before running npm run deploy.')
}

const userName = readGitConfig('user.name', 'Udara Sankalpa Dias')
const userEmail = readGitConfig('user.email', 'udarasankalpa61@gmail.com')

if (!skipBuild) {
  run('npm run build')
}

if (!existsSync(distDir)) {
  throw new Error('dist/ directory not found. Run "npm run build" first.')
}

writeFileSync(resolve(distDir, '.nojekyll'), '')

if (existsSync(distGitDir)) {
  rmSync(distGitDir, { recursive: true, force: true })
}

try {
  run('git init -b gh-pages', distDir)
  run(`git config user.name "${userName}"`, distDir)
  run(`git config user.email "${userEmail}"`, distDir)
  run('git add -A', distDir)
  run('git commit -m "Deploy portfolio to GitHub Pages"', distDir)
  run(`git push --force "${originUrl}" gh-pages`, distDir)
} finally {
  if (existsSync(distGitDir)) {
    rmSync(distGitDir, { recursive: true, force: true })
  }
}

console.log('Successfully deployed dist/ to gh-pages branch.')
