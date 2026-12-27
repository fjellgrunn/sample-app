import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CacheDemo } from '../../../src/client/components/CacheDemo';

const types = [
  { id: 'a', name: 'Buttons', code: 'BUTTON' },
  { id: 'b', name: 'Tables', code: 'TABLE' }
];
const widget = { id: 'w-0', name: 'Save', widgetTypeId: 'a', isActive: true };
const find = vi.fn();
const resetWidgets = vi.fn();
const resetTypes = vi.fn();
vi.mock('../../../src/client/providers/WidgetProvider', () => ({
  useWidgetAdapter: () => ({
    all: async () => ({ items: [widget] }),
    find,
    cache: { operations: { reset: resetWidgets } }
  })
}));
vi.mock('../../../src/client/providers/WidgetTypeProvider', () => ({
  useWidgetTypeAdapter: () => ({
    all: async () => ({ items: types }),
    cache: { operations: { reset: resetTypes } }
  })
}));

const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }));

describe('Widget queries', () => {
  beforeEach(async () => {
    vi.resetAllMocks();
    render(<CacheDemo />);
    await screen.findByLabelText('Widget type');
  });

  it('shows observed records and elapsed time without attributing the source', async () => {
    click('Get all widgets');
    expect(await screen.findByText('Last query returned 1 record.')).toBeVisible();
    expect(screen.getByText(/1 returned .* ms elapsed/)).toBeInTheDocument();
    expect(screen.getByText('w-0')).toBeInTheDocument();
    expect(screen.queryByText(/^Cache (Hit|Miss)$/)).toBeNull();
  });

  it('separates type IDs, replaces a repeated query and resets both caches', async () => {
    find.mockResolvedValueOnce({ items: [widget] }).mockResolvedValueOnce({ items: [] }).mockResolvedValueOnce({ items: [] });
    click('Get by type');
    await screen.findByText('w-0');
    expect(find).toHaveBeenCalledWith('byType', { widgetTypeId: 'a' });
    fireEvent.change(screen.getByLabelText('Widget type'), { target: { value: 'b' } });
    click('Get by type');
    await screen.findByText('Last query returned 0 records.');
    expect(find).toHaveBeenLastCalledWith('byType', { widgetTypeId: 'b' });
    expect(screen.getAllByText('Widgets by type', { selector: 'h3' })).toHaveLength(2);
    click('Get by type');
    await waitFor(() => expect(screen.getAllByText('Widgets by type', { selector: 'h3' })).toHaveLength(2));
    click('Clear widget and type caches');
    await waitFor(() => expect(resetTypes).toHaveBeenCalledOnce());
    expect(resetWidgets).toHaveBeenCalledOnce();
    expect(screen.queryByText('w-0')).toBeNull();
  });

  it('removes the old result after failure and accepts a retry', async () => {
    find.mockResolvedValueOnce({ items: [widget] }).mockRejectedValueOnce(new Error('offline')).mockResolvedValueOnce({ items: [] });
    click('Get active widgets');
    await screen.findByText('w-0');
    click('Get active widgets');
    expect(await screen.findByRole('alert')).toHaveTextContent('failed');
    expect(screen.queryByText('w-0')).toBeNull();
    click('Get active widgets');
    await screen.findByText('Last query returned 0 records.');
    expect(screen.queryByRole('alert')).toBeNull();
  });
});
