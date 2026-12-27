'use client';

import React, { useEffect, useState } from 'react';
import { IQFactory } from '@fjell/core';
import { useWidgetAdapter } from '../providers/WidgetProvider';
import { useWidgetTypeAdapter } from '../providers/WidgetTypeProvider';
import type { Widget } from '../../model/Widget';
import type { WidgetType } from '../../model/WidgetType';

type Row = Widget | WidgetType;
type Result = {
  label: string;
  operation: string;
  rows: Row[];
  duration: number;
};

export function CacheDemo() {
  const widgets = useWidgetAdapter();
  const types = useWidgetTypeAdapter();
  const [choices, setChoices] = useState<WidgetType[]>([]);
  const [selected, setSelected] = useState('');
  const [choiceError, setChoiceError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [results, setResults] = useState<Result[]>([]);

  // Populate the selector once. A late reply must not update an unmounted view.
  useEffect(() => {
    let current = true;
    async function loadTypes() {
      try {
        const { items } = await types.all(IQFactory.all().toQuery());
        if (current) {
          setChoices(items);
          setSelected(items[0]?.id ?? '');
        }
      } catch {
        if (current) setChoiceError(true);
      }
    }
    void loadTypes();
    return () => { current = false; };
    // The provider context changes on each read. Re-querying on every render
    // would keep reloading the selector.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function run(label: string, operation: string, read: () => Promise<{ items: Row[] }>) {
    setBusy(true);
    setError('');
    setResults(old => old.filter(r => r.operation !== operation));
    const start = performance.now();
    try {
      const { items } = await read();
      const duration = performance.now() - start;
      setResults(old => [{ label, operation, duration, rows: items }, ...old]);
    } catch {
      setError(`${label} failed. Check the local API and retry.`);
    } finally {
      setBusy(false);
    }
  }

  async function clear() {
    setBusy(true);
    setError('');
    setResults([]);
    try {
      await widgets.cache.operations.reset();
      await types.cache.operations.reset();
    } catch {
      setError('Could not reset both caches. Check their state on the Debug page.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="widget-guide">
      <h1>Query the widget cache</h1>
      <p>Compare a full list with a filtered result. Each read goes through a React
        adapter and the browser cache. Express reads the underlying data from SQLite.</p>
      <p>Open the Network panel in your browser, then repeat a query. Check for a request
        to the API on port 3001. The elapsed time alone cannot identify a cache hit.</p>
      <fieldset disabled={busy}>
        <legend>Read records</legend>
        <div className="query-buttons">
          <button onClick={() => run('All widgets', 'widgets.all', () => widgets.all(IQFactory.all().toQuery()))}>
            Get all widgets
          </button>
          <button onClick={() => run('All widget types', 'types.all', () => types.all(IQFactory.all().toQuery()))}>
            Get all widget types
          </button>
          <button onClick={() => run('Active widgets', 'widgets.find("active")', () => widgets.find('active', {}))}>
            Get active widgets
          </button>
          <button onClick={() => run('Button widgets', 'widgets.find("byTypeCode", {code: "BUTTON"})',
            () => widgets.find('byTypeCode', { code: 'BUTTON' }))}>
            Get button widgets
          </button>
        </div>
        {choiceError && <p role="alert">Could not load the widget types. Check the API, then reload the page.</p>}
        {choices.length > 0 && <div className="query-buttons">
          <label htmlFor="widget-kind">Widget type</label>
          <select id="widget-kind" value={selected} onChange={e => setSelected(e.target.value)}>
            {choices.map(t => <option key={t.id} value={t.id}>{t.name} ({t.code})</option>)}
          </select>
          <button onClick={() => run('Widgets by type', `widgets.find("byType", ${JSON.stringify({ widgetTypeId: selected })})`,
            () => widgets.find('byType', { widgetTypeId: selected }))}>
            Get by type
          </button>
        </div>}
        <button className="reset-queries" onClick={clear}>Clear widget and type caches</button>
      </fieldset>
      <h2>Results</h2>
      {error && <p role="alert">{error}</p>}
      <p role="status">{busy ? 'Working…' : results.length
        ? `Last query returned ${results[0].rows.length} record${results[0].rows.length === 1 ? '' : 's'}.`
        : 'Choose a query to read records.'}</p>
      {results.map(({ label, operation, duration, rows }) => (
        <section className="query-result" key={operation}>
          <h3>{label}</h3>
          <code>{operation}</code>
          <p>{rows.length} returned · {duration.toFixed(1)} ms elapsed</p>
          <details>
            <summary>View records ({rows.length})</summary>
            <div className="query-rows" role="region" aria-label={label} tabIndex={0}>
              <table>
                <caption>{label}</caption>
                <thead><tr><th scope="col">Name</th><th scope="col">Type</th><th scope="col">Active</th>
                  <th scope="col">ID</th><th scope="col">Record</th></tr></thead>
                <tbody>{rows.map(row => (
                  <tr key={row.id}>
                    <td>{row.name}</td>
                    <td>{'code' in row ? row.code : choices.find(t => t.id === row.widgetTypeId)?.name ?? row.widgetTypeId}</td>
                    <td>{row.isActive ? 'Yes' : 'No'}</td>
                    <td><code>{row.id}</code></td>
                    <td><details><summary>JSON</summary><pre>{JSON.stringify(row, null, 2)}</pre></details></td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </details>
        </section>
      ))}
      <h2>What to compare</h2>
      <p>Run the active finder and the full list. Every ID in the active result should
        also appear in the full list on an unchanged fixture. Change the selected type
        to compare two finder inputs. The latest result for each input stays here until
        you repeat that query, leave this page or clear the caches.</p>
    </div>
  );
}

export default CacheDemo;
