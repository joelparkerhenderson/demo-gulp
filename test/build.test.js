'use strict'

const { test, before } = require('node:test')
const assert = require('node:assert')
const { execFileSync } = require('node:child_process')
const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const read = file => fs.readFileSync(path.join(root, file))
const gulp = task => execFileSync('npx', ['gulp', task], { cwd: root })

before(() => {
    fs.rmSync(path.join(root, 'dist'), { recursive: true, force: true })
    ;['html', 'images', 'styles', 'templates'].forEach(gulp)
})

test('html files are copied unchanged', () => {
    assert.deepStrictEqual(read('dist/html/example.html'), read('src/html/example.html'))
})

test('image files are copied byte for byte', () => {
    assert.deepStrictEqual(read('dist/assets/images/placeholder.png'), read('src/assets/images/placeholder.png'))
})

test('styles are compiled by Tailwind CSS', () => {
    const css = read('dist/assets/styles/styles.css').toString()
    assert.doesNotMatch(css, /@tailwind|@import/)
    assert.match(css, /box-sizing: border-box/)
})

test('templates are rendered by mustache', () => {
    assert.ok(read('dist/templates/alpha.html').length > 0)
})
