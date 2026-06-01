/**
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

import injectCustomCss from './injectCustomCss';

afterEach(() => {
  document.querySelectorAll('.CssEditor-css').forEach(el => el.remove());
});

test('injects sanitized CSS into the DOM', () => {
  const css = '.dashboard { color: red; }';
  injectCustomCss(css);
  const style = document.querySelector('.CssEditor-css');
  expect(style).not.toBeNull();
  expect(style?.innerHTML).toBe('.dashboard { color: red; }');
});

test('strips url() from injected CSS', () => {
  const css = '.evil { background: url(https://evil.com/track); color: blue; }';
  injectCustomCss(css);
  const style = document.querySelector('.CssEditor-css');
  expect(style?.innerHTML).not.toContain('evil.com');
  expect(style?.innerHTML).toContain('color: blue');
});

test('strips @import from injected CSS', () => {
  const css = '@import url("https://evil.com"); .safe { margin: 0; }';
  injectCustomCss(css);
  const style = document.querySelector('.CssEditor-css');
  expect(style?.innerHTML).not.toContain('@import');
  expect(style?.innerHTML).toContain('margin: 0');
});

test('returns a cleanup function that removes the style element', () => {
  const cleanup = injectCustomCss('.test { color: green; }');
  expect(document.querySelector('.CssEditor-css')).not.toBeNull();
  cleanup();
  expect(document.querySelector('.CssEditor-css')).toBeNull();
});
