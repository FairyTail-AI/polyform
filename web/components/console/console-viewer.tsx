'use client'

import React, { useState, useEffect } from 'react';
import {useConsoleMonitor} from "@/hooks/use-console-monitor";

export function ConsoleViewer() {
  const { logs, clearLogs } = useConsoleMonitor();
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [autoScroll, setAutoScroll] = useState(true);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (autoScroll && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const filteredLogs = logs.filter(log => {
    if (filter !== 'all' && log.type !== filter) return false;
    if (search) {
      const searchLower = search.toLowerCase();
      const messageString = log.message
        .map(m => typeof m === 'object' ? JSON.stringify(m) : String(m))
        .join(' ')
        .toLowerCase();
      return messageString.includes(searchLower);
    }
    return true;
  });

  return (
    <div className="w-full max-w-4xl border rounded-lg shadow-sm bg-white">
      <div className="border-b p-4 flex items-center gap-4">
        <select
          className="border rounded px-2 py-1"
          value={filter}
          onChange={e => setFilter(e.target.value)}
        >
          <option value="all">All Logs</option>
          <option value="log">Log</option>
          <option value="info">Info</option>
          <option value="warn">Warn</option>
          <option value="error">Error</option>
          <option value="debug">Debug</option>
        </select>

        <input
          type="text"
          placeholder="Search logs..."
          className="border rounded px-2 py-1 flex-1"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={autoScroll}
            onChange={e => setAutoScroll(e.target.checked)}
          />
          Auto-scroll
        </label>

        <button
          onClick={clearLogs}
          className="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200"
        >
          Clear
        </button>
      </div>

      <div
        ref={scrollRef}
        className="h-[500px] overflow-auto p-4 font-mono text-sm"
      >
        {filteredLogs.map((log, index) => (
          <div
            key={index}
            className={`mb-2 p-2 rounded ${
              log.type === 'error' ? 'bg-red-50 text-red-700' :
                log.type === 'warn' ? 'bg-yellow-50 text-yellow-700' :
                  log.type === 'info' ? 'bg-blue-50 text-blue-700' :
                    'bg-gray-50'
            }`}
          >
            <div className="text-xs text-gray-500 mb-1">
              {(log.timestamp / 1000).toFixed(3)}s
              {log.location && ` - ${log.location}`}
              {log.componentName && ` - ${log.componentName}`}
            </div>

            {log.message.map((msg, i) => (
              <div key={i} className="whitespace-pre-wrap">
                {typeof msg === 'object'
                  ? JSON.stringify(msg, null, 2)
                  : String(msg)
                }
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}