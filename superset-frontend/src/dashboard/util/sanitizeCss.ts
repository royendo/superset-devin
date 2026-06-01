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

/**
 * Strips known CSS exfiltration and injection vectors from user-provided CSS.
 *
 * Blocked patterns:
 * - url() values (data exfiltration via background-image, etc.)
 * - @import rules (external resource loading)
 * - expression() (legacy IE JavaScript execution)
 * - behavior: property (legacy IE HTC attachment)
 * - -moz-binding: property (Firefox XBL binding)
 */
export default function sanitizeCss(css: string): string {
  let sanitized = css;

  // Remove @import rules (with or without url())
  sanitized = sanitized.replace(
    /@import\s+(?:url\s*\([^)]*\)|['"][^'"]*['"])[^;]*;?/gi,
    '',
  );

  // Remove url() values — replace with none to preserve property structure
  sanitized = sanitized.replace(/url\s*\(\s*[^)]*\)/gi, 'none');

  // Remove expression() — legacy IE JS execution
  sanitized = sanitized.replace(/expression\s*\([^)]*\)/gi, 'none');

  // Remove behavior: property values
  sanitized = sanitized.replace(/behavior\s*:\s*[^;}"']*/gi, '');

  // Remove -moz-binding: property values
  sanitized = sanitized.replace(/-moz-binding\s*:\s*[^;}"']*/gi, '');

  return sanitized;
}
