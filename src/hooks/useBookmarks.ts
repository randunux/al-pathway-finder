'use client';

import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'al_bookmarks_v1';
const SYNC_EVENT = 'al-bookmarks-updated';

export interface BookmarksState {
  degrees: string[];
  universities: string[];
  posts: string[];
}

const EMPTY_BOOKMARKS: BookmarksState = {
  degrees: [],
  universities: [],
  posts: [],
};

function readBookmarks(): BookmarksState {
  if (typeof window === 'undefined') return EMPTY_BOOKMARKS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_BOOKMARKS;
    const parsed = JSON.parse(raw);
    return {
      degrees: Array.isArray(parsed?.degrees)
        ? parsed.degrees.filter((x: unknown): x is string => typeof x === 'string')
        : [],
      universities: Array.isArray(parsed?.universities)
        ? parsed.universities.filter((x: unknown): x is string => typeof x === 'string')
        : [],
      posts: Array.isArray(parsed?.posts)
        ? parsed.posts.filter((x: unknown): x is string => typeof x === 'string')
        : [],
    };
  } catch {
    return EMPTY_BOOKMARKS;
  }
}

function writeBookmarks(next: BookmarksState) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(SYNC_EVENT));
  } catch {
    // ignore storage errors
  }
}

export function useBookmarks() {
  const [state, setState] = useState<BookmarksState>(EMPTY_BOOKMARKS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(readBookmarks());
    setHydrated(true);

    const handleSync = () => setState(readBookmarks());
    window.addEventListener(SYNC_EVENT, handleSync);
    window.addEventListener('storage', handleSync);
    return () => {
      window.removeEventListener(SYNC_EVENT, handleSync);
      window.removeEventListener('storage', handleSync);
    };
  }, []);

  const toggleDegree = useCallback((code: string) => {
    const current = readBookmarks();
    const padded = String(code).padStart(3, '0');
    const exists = current.degrees.includes(padded);
    const next: BookmarksState = {
      ...current,
      degrees: exists
        ? current.degrees.filter((c) => c !== padded)
        : [...current.degrees, padded],
    };
    setState(next);
    writeBookmarks(next);
  }, []);

  const toggleUniversity = useCallback((slug: string) => {
    const current = readBookmarks();
    const exists = current.universities.includes(slug);
    const next: BookmarksState = {
      ...current,
      universities: exists
        ? current.universities.filter((s) => s !== slug)
        : [...current.universities, slug],
    };
    setState(next);
    writeBookmarks(next);
  }, []);

  const togglePost = useCallback((slug: string) => {
    const current = readBookmarks();
    const exists = current.posts.includes(slug);
    const next: BookmarksState = {
      ...current,
      posts: exists
        ? current.posts.filter((s) => s !== slug)
        : [...current.posts, slug],
    };
    setState(next);
    writeBookmarks(next);
  }, []);

  const clearAll = useCallback(() => {
    setState(EMPTY_BOOKMARKS);
    writeBookmarks(EMPTY_BOOKMARKS);
  }, []);

  const isDegreeSaved = useCallback(
    (code: string) => hydrated && state.degrees.includes(String(code).padStart(3, '0')),
    [hydrated, state.degrees]
  );

  const isUniversitySaved = useCallback(
    (slug: string) => hydrated && state.universities.includes(slug),
    [hydrated, state.universities]
  );

  const isPostSaved = useCallback(
    (slug: string) => hydrated && state.posts.includes(slug),
    [hydrated, state.posts]
  );

  const totalSaved = hydrated
    ? state.degrees.length + state.universities.length + state.posts.length
    : 0;

  return {
    degrees: state.degrees,
    universities: state.universities,
    posts: state.posts,
    totalSaved,
    hydrated,
    isDegreeSaved,
    toggleDegree,
    isUniversitySaved,
    toggleUniversity,
    isPostSaved,
    togglePost,
    clearAll,
  };
}
