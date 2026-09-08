import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const siteDir = path.join(rootDir, 'ranjan-coding-classes', 'ranjan-coding-classes');

test('Root redirect file exists and points to inner site', () => {
  const rootIndex = path.join(rootDir, 'index.html');
  assert.ok(fs.existsSync(rootIndex), 'root index.html should exist');
  const content = fs.readFileSync(rootIndex, 'utf-8');
  assert.match(content, /ranjan-coding-classes\/ranjan-coding-classes\/index\.html/i);
});

test('Main index.html has complete HTML5 structure and metadata', () => {
  const mainIndex = path.join(siteDir, 'index.html');
  assert.ok(fs.existsSync(mainIndex), 'main index.html should exist');
  const content = fs.readFileSync(mainIndex, 'utf-8');

  assert.match(content, /<!doctype html>/i, 'must contain doctype html');
  assert.match(content, /<html\s+lang=["']en["']/i, 'must declare lang="en"');
  assert.match(content, /<meta\s+charset=["']utf-8["']/i, 'must have charset utf-8');
  assert.match(content, /<meta\s+name=["']viewport["']/i, 'must have viewport meta tag');
  assert.match(content, /<title>.*Ranjan Coding Classes.*<\/title>/i, 'must have descriptive title');
  assert.match(content, /<meta\s+name=["']description["']/i, 'must have meta description');
});

test('Referenced local CSS stylesheets exist and are non-empty', () => {
  const mainIndex = path.join(siteDir, 'index.html');
  const content = fs.readFileSync(mainIndex, 'utf-8');
  const cssMatches = [...content.matchAll(/<link\s+rel=["']stylesheet["']\s+href=["']([^"']+)["']/gi)];

  assert.ok(cssMatches.length > 0, 'should have at least one CSS stylesheet');
  for (const match of cssMatches) {
    const href = match[1];
    if (!href.startsWith('http://') && !href.startsWith('https://')) {
      const cssPath = path.join(siteDir, href);
      assert.ok(fs.existsSync(cssPath), `CSS file ${href} should exist at ${cssPath}`);
      const stat = fs.statSync(cssPath);
      assert.ok(stat.size > 0, `CSS file ${href} should not be empty`);
    }
  }
});

test('Referenced local JavaScript files exist and are non-empty', () => {
  const mainIndex = path.join(siteDir, 'index.html');
  const content = fs.readFileSync(mainIndex, 'utf-8');
  const scriptMatches = [...content.matchAll(/<script\s+src=["']([^"']+)["']/gi)];

  assert.ok(scriptMatches.length > 0, 'should have at least one JS script');
  for (const match of scriptMatches) {
    const src = match[1];
    if (!src.startsWith('http://') && !src.startsWith('https://')) {
      const scriptPath = path.join(siteDir, src);
      assert.ok(fs.existsSync(scriptPath), `Script file ${src} should exist at ${scriptPath}`);
      const stat = fs.statSync(scriptPath);
      assert.ok(stat.size > 0, `Script file ${src} should not be empty`);
    }
  }
});

test('Referenced local image and asset files exist and are non-empty', () => {
  const mainIndex = path.join(siteDir, 'index.html');
  const content = fs.readFileSync(mainIndex, 'utf-8');
  const imgMatches = [...content.matchAll(/<img\s+[^>]*src=["']([^"']+)["']/gi)];

  assert.ok(imgMatches.length > 0, 'should have at least one img tag');
  for (const match of imgMatches) {
    const src = match[1];
    if (!src.startsWith('http://') && !src.startsWith('https://') && !src.startsWith('data:')) {
      const imgPath = path.join(siteDir, src);
      assert.ok(fs.existsSync(imgPath), `Image file ${src} should exist at ${imgPath}`);
      const stat = fs.statSync(imgPath);
      assert.ok(stat.size > 0, `Image file ${src} should not be empty`);
    }
  }
});

test('All SVG assets in assets folder are valid SVG XML', () => {
  const assetsDir = path.join(siteDir, 'assets');
  assert.ok(fs.existsSync(assetsDir), 'assets folder should exist');
  const files = fs.readdirSync(assetsDir).filter(f => f.endsWith('.svg'));
  assert.ok(files.length > 0, 'should contain SVG assets');

  for (const file of files) {
    const filePath = path.join(assetsDir, file);
    const content = fs.readFileSync(filePath, 'utf-8');
    assert.ok(content.includes('<svg'), `${file} should contain <svg tag`);
    assert.ok(content.includes('</svg>'), `${file} should contain </svg> closing tag`);
  }
});

test('Contact and enquiry form interactive elements are fully configured', () => {
  const mainIndex = path.join(siteDir, 'index.html');
  const content = fs.readFileSync(mainIndex, 'utf-8');

  assert.ok(content.includes('id="enquiry"'), 'enquiry modal dialog should exist');
  assert.ok(content.includes('id="submitEnquiry"'), 'enquiry submit button should exist');
  assert.ok(content.includes('id="name"'), 'name input should exist');
  assert.ok(content.includes('id="email"'), 'email input should exist');
  assert.ok(content.includes('id="phone"'), 'phone input should exist');
  assert.ok(content.includes('id="interest"'), 'interest selector should exist');
  assert.ok(content.includes('href="tel:'), 'phone call links should exist');
});
