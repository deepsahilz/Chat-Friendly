import React, { useCallback, useEffect, useState } from 'react';
import axios from 'axios';

const ServerStatusBanner = () => {
  const [status, setStatus] = useState(null); // null | { kind: 'server-down' | 'db-down', message: string }
  const [checking, setChecking] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const checkHealth = useCallback(async () => {
    setChecking(true);
    try {
      const { data } = await axios.get('/api/health', { timeout: 5000 });
      if (data?.database?.connected) {
        setStatus(null);
      } else {
        setStatus({
          kind: 'db-down',
          message:
            data?.database?.message ||
            'Database is not connected. Copy server/.env.example to server/.env and configure MONGO_URI.',
        });
      }
    } catch (error) {
      if (error.response?.data?.database) {
        setStatus({
          kind: 'db-down',
          message:
            error.response.data.database.message ||
            'Database is not connected. Check MONGO_URI in server/.env.',
        });
      } else {
        setStatus({
          kind: 'server-down',
          message:
            'Backend server is not reachable at http://localhost:5000. Run "npm run dev" from the project root to start both client and server.',
        });
      }
    } finally {
      setChecking(false);
    }
  }, []);

  useEffect(() => {
    checkHealth();
  }, [checkHealth]);

  if (!status || dismissed) return null;

  const isServerDown = status.kind === 'server-down';

  return (
    <div
      role="alert"
      className={`fixed top-0 left-0 right-0 z-50 px-4 py-2.5 text-sm shadow-md border-b flex items-center justify-between gap-4 ${
        isServerDown
          ? 'bg-red-50 border-red-300 text-red-900'
          : 'bg-amber-50 border-amber-300 text-amber-900'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 min-w-0">
        <span className="font-semibold shrink-0">
          {isServerDown ? 'Server Unavailable:' : 'Database Not Connected:'}
        </span>
        <span className="break-words">{status.message}</span>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={checkHealth}
          disabled={checking}
          className="px-2.5 py-1 rounded border border-current text-xs font-medium hover:opacity-80 disabled:opacity-50"
        >
          {checking ? 'Checking...' : 'Retry'}
        </button>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss status message"
          className="px-2 py-1 rounded text-xs font-medium hover:opacity-70"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
};

export default ServerStatusBanner;
