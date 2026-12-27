import Link from 'next/link';

export default function VerificationPage() {
  return (
    <div className="widget-guide">
      <h1>Verify the Fjell 4 widget application</h1>
      <p>This page lists checks you can run against a disposable local database.
        It does not run tests or certify a deployment.</p>

      <h2>1. Check the API and SQLite</h2>
      <p>Start the app with <code>npm run dev:all</code> in an isolated checkout.
        Check the <a href="http://localhost:3001/api/health">API</a> and
        the <a href="http://localhost:3001/health/database">database</a> separately.
        Compare the <a href="http://localhost:3001/api/widgets/summary">widget counts</a> with
        the rows in your local fixture.</p>

      <h2>2. Inspect a query</h2>
      <p>Open <Link href="/cache-demo">Queries</Link>. Run the complete list and the
        active finder. Expand the rows and compare IDs. Repeat one query with the
        Network panel open to see whether it contacts Express.</p>
      <p>Use <Link href="/cache-debug">Debug</Link> to inspect the individual caches.
        Clearing a browser cache leaves the rows in SQLite intact.</p>

      <h2>3. Run the tests</h2>
      <p>Stop the demo first. Run these commands at the project root with the locked dependencies installed.</p>
      <pre>{`npm run lint
npm run type-check
npm run build
npm test`}</pre>
      <p>Report the number of passing, failed and skipped tests from that run. The
        client tests use controlled inputs. A browser session and a fresh database
        read provide separate evidence.</p>
      <a href="https://github.com/fjellgrunn/sample-app/blob/working/guide/playbooks.md">Source and verification steps</a>
    </div>
  );
}
