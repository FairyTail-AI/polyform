import { useEffect, useRef } from 'react';

interface LogEntry {
  type: string;
  timestamp: number;
  message: any[];
  componentName?: string;
  location?: string;
}

export function useConsoleMonitor(options = {
  trackComponents: true,
  trackErrors: true,
  trackConsole: true,
  maxLogs: 1000
}) {
  const logs = useRef<LogEntry[]>([]);
  const startTime = useRef(Date.now());
  const originalConsole = useRef<any>({});

  const addLog = (entry: LogEntry) => {
    logs.current = [
      ...logs.current.slice(-(options.maxLogs - 1)),
      entry
    ];
  };

  // Console method interceptor
  useEffect(() => {
    if (!options.trackConsole) return;

    const methods = ['log', 'info', 'warn', 'error', 'debug'];

    methods.forEach(method => {
      originalConsole.current[method] = console[method].bind(console);
      console[method] = (...args: any[]) => {
        const error = new Error();
        const stack = error.stack || '';
        const stackLines = stack.split('\n');
        // Get the caller location (skip first two lines which are Error and console wrapper)
        const callerLine = stackLines[2] || '';
        const location = callerLine.trim().split(' ').pop() || '';

        addLog({
          type: method,
          timestamp: Date.now() - startTime.current,
          message: args,
          location
        });
        originalConsole.current[method](...args);
      };
    });

    return () => {
      methods.forEach(method => {
        console[method] = originalConsole.current[method];
      });
    };
  }, [options.trackConsole]);

  // Error boundary for React errors
  useEffect(() => {
    if (!options.trackErrors) return;

    const originalError = window.onerror;
    window.onerror = (message, source, lineno, colno, error) => {
      addLog({
        type: 'error',
        timestamp: Date.now() - startTime.current,
        message: [{
          message,
          source,
          lineno,
          colno,
          error: error?.toString(),
          stack: error?.stack
        }],
        location: `${source}:${lineno}:${colno}`
      });

      if (originalError) {
        return originalError(message, source, lineno, colno, error);
      }
      return false;
    };

    const originalUnhandledRejection = window.onunhandledrejection;
    window.onunhandledrejection = (event) => {
      addLog({
        type: 'unhandledRejection',
        timestamp: Date.now() - startTime.current,
        message: [{
          reason: event.reason?.toString(),
          stack: event.reason?.stack
        }]
      });

      if (originalUnhandledRejection) {
        return originalUnhandledRejection(event);
      }
    };

    return () => {
      window.onerror = originalError;
      window.onunhandledrejection = originalUnhandledRejection;
    };
  }, [options.trackErrors]);

  return {
    logs: logs.current,
    clearLogs: () => {
      logs.current = [];
      startTime.current = Date.now();
    }
  };
}