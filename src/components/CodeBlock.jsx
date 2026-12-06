import React, { useMemo, useState } from 'react';
import { Check, Copy } from './Icons';
import { copyToClipboard } from '../utils';

const TOKEN_PATTERN = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|'[^']*'|"[^"]*"|`[^`]*`|\b(?:import|from|const|let|return|export|default|true|false|function|new|if|else)\b|<\/?[A-Z][\w.]*|\/?>|[A-Za-z-]+(?==))/g;

function tokenize(line) {
  const parts = [];
  let cursor = 0;
  let match;
  TOKEN_PATTERN.lastIndex = 0;

  while ((match = TOKEN_PATTERN.exec(line)) !== null) {
    if (match.index > cursor) parts.push(line.slice(cursor, match.index));
    const token = match[0];
    let kind = '';
    if (token.startsWith('//') || token.startsWith('/*')) kind = 'comment';
    else if (/^['"`]/.test(token)) kind = 'string';
    else if (/^<\/?/.test(token) || token === '>' || token === '/>') kind = 'tag';
    else if (token.endsWith('=')) kind = 'attr';
    else kind = 'keyword';
    parts.push(
      <span className={`tok-${kind}`} key={`${match.index}-${token}`}>
        {token}
      </span>,
    );
    cursor = match.index + token.length;
  }

  if (cursor < line.length) parts.push(line.slice(cursor));
  return parts;
}

export default function CodeBlock({ code, filename = 'App.jsx', label = 'JSX', compact = false }) {
  const [copied, setCopied] = useState(false);
  const lines = useMemo(() => code.replace(/\n$/, '').split('\n'), [code]);

  const handleCopy = async () => {
    const ok = await copyToClipboard(code);
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={`code-block${compact ? ' is-compact' : ''}`}>
      <div className="code-toolbar">
        <div className="code-file">
          <span className="code-file-dot" />
          {filename}
        </div>
        <div className="code-toolbar-right">
          <span className="code-lang">{label}</span>
          <button
            className={`code-copy${copied ? ' is-copied' : ''}`}
            type="button"
            onClick={handleCopy}
            aria-label="Скопировать код"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? 'Готово' : 'Копировать'}</span>
          </button>
        </div>
      </div>
      <pre className="code-pre" tabIndex={0}>
        <code>
          {lines.map((line, index) => (
            <span className="code-line" key={`${index}-${line}`}>
              <span className="code-line-number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="code-line-content">{tokenize(line)}</span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
