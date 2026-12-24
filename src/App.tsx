import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import {
  collection,
  limit,
  onSnapshot,
  query,
  Timestamp,
  where,
} from 'firebase/firestore';
import { BookId, BookshelfStage } from './components/BookshelfStage';
import { ChroniclesOfWinterScene } from './components/ChroniclesOfWinterScene';
import { DiaryEntry, DiaryPage } from './components/DiaryPage';
import { NotebookPageShell, TurningLeafState } from './components/NotebookPageShell';
import { NotebookTabItem, NotebookTabs } from './components/NotebookTabs';
import { ProjectScrollView } from './components/ProjectScrollView';
import { StickyNoteComposerModal } from './components/StickyNoteComposerModal';
import { TopBar } from './components/TopBar';
import { WorldTimePage } from './components/WorldTimePage';
import { GuestbookNoteItem, YourWordsPage } from './components/YourWordsPage';
import { CheckIcon } from './components/Icons';
import { Page01Intro } from './components/pages/Page01Intro';
import { Page02Summary } from './components/pages/Page02Summary';
import { Page03Frontend } from './components/pages/Page03Frontend';
import { Page04Backend } from './components/pages/Page04Backend';
import { Page05Interests } from './components/pages/Page05Interests';
import { Page06Education } from './components/pages/Page06Education';
import { Page07Contact } from './components/pages/Page07Contact';
import { PAGES_META } from './data/portfolioData';
import { WORLD_COUNTRIES } from './data/worldTimeData';
import { auth, db, ensureAnonymousUser, handleFirestoreError, OperationType } from './lib/firebase';

type BookStage = 'shelf' | 'pulling' | 'opening' | 'open' | 'returning';

const PORTFOLIO_TOTAL_PAGES = PAGES_META.length;
const NOTES_PER_PAGE = 4;
const FLIP_DURATION_MS = 1050;
const PULL_DURATION_MS = 1150;
const COVER_OPEN_DURATION_MS = 1200;
const SCROLL_PULL_DURATION_MS = 850;
const SCROLL_OPEN_DURATION_MS = 2300;

export default function App() {
  const [activeBook, setActiveBook] = useState<BookId>('portfolio');
  const [bookStage, setBookStage] = useState<BookStage>('shelf');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [turningLeaf, setTurningLeaf] = useState<TurningLeafState | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Your Words Firebase Auth & Notes state
  const [composerOpen, setComposerOpen] = useState<boolean>(false);
  const [anonUser, setAnonUser] = useState<User | null>(auth.currentUser);
  const [authReady, setAuthReady] = useState<boolean>(false);
  const [authErrorCode, setAuthErrorCode] = useState<string | null>(null);
  const [guestbookNotes, setGuestbookNotes] = useState<GuestbookNoteItem[]>([]);
  const [loadingNotes, setLoadingNotes] = useState<boolean>(true);
  const [fatalFirestoreError, setFatalFirestoreError] = useState<Error | null>(null);

  // Magic Diary AI Chatbot state
  const [diaryEntries, setDiaryEntries] = useState<DiaryEntry[]>([
    { id: 1, question: '', answer: '' },
  ]);
  const [diaryAskingPage, setDiaryAskingPage] = useState<number | null>(null);
  const [activeScrollIndex, setActiveScrollIndex] = useState<number>(0);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const flipTimerRef = useRef<number | null>(null);
  const stageTimersRef = useRef<number[]>([]);
  const flipSeqRef = useRef<number>(0);
  const goToPageRef = useRef<(targetPage: number, overrideMaxPages?: number) => void>(() => {});

  if (fatalFirestoreError) {
    throw fatalFirestoreError;
  }

  const clearStageTimers = useCallback(() => {
    stageTimersRef.current.forEach((id) => window.clearTimeout(id));
    stageTimersRef.current = [];
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  }, []);

  // Keep Firebase Auth state synced & sign in anonymously when opening Your Words
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setAnonUser(nextUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (activeBook !== 'your-words' || bookStage === 'shelf') return;

    if (!auth.currentUser) {
      setAuthErrorCode(null);
      ensureAnonymousUser().catch((err: unknown) => {
        const code =
          typeof err === 'object' && err !== null && 'code' in err
            ? String((err as { code: unknown }).code)
            : 'auth/unknown';
        setAuthErrorCode(code);
        setAuthReady(true);
        setLoadingNotes(false);
      });
    }
  }, [activeBook, bookStage]);

  // Subscribe to public guestbook notes when reading Your Words
  useEffect(() => {
    if (activeBook !== 'your-words' || bookStage === 'shelf' || !authReady || !anonUser) return;

    setLoadingNotes(true);
    const notesPath = 'guestbook_notes';
    const notesQuery = query(
      collection(db, notesPath),
      where('visibility', '==', 'public'),
      limit(100)
    );

    const unsubscribe = onSnapshot(
      notesQuery,
      (snapshot) => {
        const loaded: GuestbookNoteItem[] = snapshot.docs.map((d) => {
          const data = d.data();
          const ts = data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : Date.now();
          return {
            id: d.id,
            authorName: typeof data.authorName === 'string' ? data.authorName : 'Visitor',
            message: typeof data.message === 'string' ? data.message : '',
            authorUid: typeof data.authorUid === 'string' ? data.authorUid : '',
            createdAtMs: ts,
          };
        });
        // Chronological order so new entries naturally fill and create new pages at the end
        loaded.sort((a, b) => a.createdAtMs - b.createdAtMs);
        setGuestbookNotes(loaded);
        setLoadingNotes(false);
      },
      (error) => {
        setLoadingNotes(false);
        try {
          handleFirestoreError(error, OperationType.LIST, notesPath);
        } catch (wrapped) {
          setFatalFirestoreError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
        }
      }
    );

    return unsubscribe;
  }, [activeBook, bookStage, authReady, anonUser]);

  const yourWordsTotalPages = Math.max(1, Math.ceil(guestbookNotes.length / NOTES_PER_PAGE));
  const totalPages =
    activeBook === 'portfolio'
      ? PORTFOLIO_TOTAL_PAGES
      : activeBook === 'your-words'
        ? yourWordsTotalPages
        : activeBook === 'world-time'
          ? WORLD_COUNTRIES.length
          : diaryEntries.length;

  // Clamp currentPage if totalPages shrinks
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const activeTabs: NotebookTabItem[] = useMemo(() => {
    if (activeBook === 'portfolio') {
      return PAGES_META.map((p) => ({
        id: p.id,
        tabLabel: p.tabLabel,
        shortTitle: p.shortTitle,
      }));
    }
    if (activeBook === 'world-time') {
      return WORLD_COUNTRIES.map((country, idx) => ({
        id: idx + 1,
        tabLabel: country.tabLabel,
        shortTitle: `${country.name} — ${country.capital}`,
      }));
    }
    if (activeBook === 'diary') {
      return diaryEntries.map((entry, idx) => {
        const id = idx + 1;
        const padded = String(id).padStart(2, '0');
        return {
          id,
          tabLabel: `${padded} • Leaf ${id}`,
          shortTitle: entry.question.trim()
            ? `Leaf ${id}: ${entry.question.trim().slice(0, 26)}`
            : `Enchanted Leaf ${id}`,
        };
      });
    }
    return Array.from({ length: yourWordsTotalPages }, (_, idx) => {
      const id = idx + 1;
      const padded = String(id).padStart(2, '0');
      return {
        id,
        tabLabel: `${padded} • Pg ${id}`,
        shortTitle: `Reader Notes — Page ${id}`,
      };
    });
  }, [activeBook, diaryEntries, yourWordsTotalPages]);

  const handleRetryAnonAuth = useCallback(async () => {
    setAuthErrorCode(null);
    setLoadingNotes(true);
    try {
      const signedIn = await ensureAnonymousUser();
      setAnonUser(signedIn);
    } catch (err: unknown) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code: unknown }).code)
          : 'auth/unknown';
      setAuthErrorCode(code);
      setLoadingNotes(false);
    }
  }, []);

  const handlePickBook = useCallback(
    (book: BookId) => {
      if (bookStage !== 'shelf') return;

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      clearStageTimers();
      setActiveBook(book);
      setComposerOpen(false);
      setCurrentPage(1);
      setTurningLeaf(null);

      if (prefersReducedMotion) {
        setBookStage('open');
        return;
      }

      setBookStage('pulling');

      const t1 = window.setTimeout(() => {
        setBookStage('opening');
        const t2 = window.setTimeout(() => {
          setBookStage('open');
        }, COVER_OPEN_DURATION_MS);
        stageTimersRef.current.push(t2);
      }, PULL_DURATION_MS);

      stageTimersRef.current.push(t1);
    },
    [bookStage, clearStageTimers]
  );

  const handlePickWinter = useCallback(() => {
    if (bookStage !== 'shelf') return;
    clearStageTimers();
    setActiveBook('winter');
    setComposerOpen(false);
    setTurningLeaf(null);
    setBookStage('pulling');

    const t = window.setTimeout(() => {
      setBookStage('open');
    }, 1050);
    stageTimersRef.current.push(t);
  }, [bookStage, clearStageTimers]);

  const handleWinterBlastComplete = useCallback(() => {
    clearStageTimers();
    setBookStage('returning');
  }, [clearStageTimers]);

  const handleReturnComplete = useCallback(() => {
    clearStageTimers();
    setBookStage('shelf');
  }, [clearStageTimers]);

  const handlePickScroll = useCallback(
    (scrollIdx: number) => {
      if (bookStage !== 'shelf') return;

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      clearStageTimers();
      setActiveBook('scrolls');
      setActiveScrollIndex(scrollIdx);
      setComposerOpen(false);
      setCurrentPage(1);
      setTurningLeaf(null);

      if (prefersReducedMotion) {
        setBookStage('open');
        return;
      }

      setBookStage('pulling');

      const t1 = window.setTimeout(() => {
        setBookStage('opening');
        const t2 = window.setTimeout(() => {
          setBookStage('open');
        }, SCROLL_OPEN_DURATION_MS);
        stageTimersRef.current.push(t2);
      }, SCROLL_PULL_DURATION_MS);

      stageTimersRef.current.push(t1);
    },
    [bookStage, clearStageTimers]
  );

  const handleSelectScrollInView = useCallback(
    (scrollIdx: number) => {
      if (scrollIdx === activeScrollIndex) return;

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      clearStageTimers();
      setActiveScrollIndex(scrollIdx);

      if (prefersReducedMotion) {
        setBookStage('open');
        return;
      }

      setBookStage('opening');
      const t = window.setTimeout(() => {
        setBookStage('open');
      }, SCROLL_OPEN_DURATION_MS);
      stageTimersRef.current.push(t);
    },
    [activeScrollIndex, clearStageTimers]
  );

  const handleBackToShelf = useCallback(() => {
    clearStageTimers();
    if (flipTimerRef.current !== null) {
      window.clearTimeout(flipTimerRef.current);
      flipTimerRef.current = null;
    }
    setComposerOpen(false);
    setTurningLeaf(null);
    setCurrentPage(1);
    setBookStage('shelf');
  }, [clearStageTimers]);

  const handleAskDiary = useCallback(
    async (pageNum: number, rawQuestion: string) => {
      const question = rawQuestion.trim();
      if (!question || diaryAskingPage !== null) return;

      const priorHistory = diaryEntries
        .slice(0, pageNum - 1)
        .filter((e) => e.question.trim() && e.answer.trim())
        .slice(-4)
        .flatMap((e) => [
          { role: 'user' as const, text: e.question.trim() },
          { role: 'model' as const, text: e.answer.trim() },
        ]);

      setDiaryAskingPage(pageNum);
      setDiaryEntries((prev) =>
        prev.map((entry, idx) =>
          idx === pageNum - 1 ? { ...entry, question, error: null } : entry
        )
      );

      try {
        const res = await fetch('/api/diary-chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question, history: priorHistory }),
        });

        let payload: { answer?: string; error?: string } = {};
        try {
          payload = (await res.json()) as { answer?: string; error?: string };
        } catch {
          payload = {};
        }

        if (!res.ok || !payload.answer) {
          const message =
            payload.error ||
            'The diary could not answer right now. Please try dipping your quill again.';
          setDiaryEntries((prev) =>
            prev.map((entry, idx) =>
              idx === pageNum - 1 ? { ...entry, error: message } : entry
            )
          );
          return;
        }

        setDiaryEntries((prev) =>
          prev.map((entry, idx) =>
            idx === pageNum - 1
              ? { ...entry, question, answer: payload.answer ?? '', error: null }
              : entry
          )
        );
      } catch {
        setDiaryEntries((prev) =>
          prev.map((entry, idx) =>
            idx === pageNum - 1
              ? {
                  ...entry,
                  error: 'Connection to the diary ink faded. Please check your network and retry.',
                }
              : entry
          )
        );
      } finally {
        setDiaryAskingPage(null);
      }
    },
    [diaryAskingPage, diaryEntries]
  );

  const handleAddDiaryPage = useCallback(() => {
    if (diaryAskingPage !== null) return;
    const lastIdx = diaryEntries.length - 1;
    const lastEntry = diaryEntries[lastIdx];
    if (lastEntry && !lastEntry.question.trim() && !lastEntry.answer.trim()) {
      if (currentPage !== diaryEntries.length) {
        goToPageRef.current(diaryEntries.length, diaryEntries.length);
      }
      return;
    }

    const nextId = (diaryEntries[lastIdx]?.id ?? 0) + 1;
    const nextTotal = diaryEntries.length + 1;
    setDiaryEntries((prev) => [...prev, { id: nextId, question: '', answer: '' }]);
    window.setTimeout(() => {
      goToPageRef.current(nextTotal, nextTotal);
    }, 0);
  }, [currentPage, diaryAskingPage, diaryEntries]);

  const renderPageContent = useCallback(
    (pageNum: number, jumpFn: (target: number) => void) => {
      if (activeBook === 'your-words') {
        const startIdx = (pageNum - 1) * NOTES_PER_PAGE;
        const pageNotes = guestbookNotes.slice(startIdx, startIdx + NOTES_PER_PAGE);
        return (
          <YourWordsPage
            pageNumber={pageNum}
            totalPages={yourWordsTotalPages}
            notes={pageNotes}
            totalNotesCount={guestbookNotes.length}
            loading={loadingNotes}
            authErrorCode={authErrorCode}
            onRetryAuth={handleRetryAnonAuth}
            onOpenPen={() => setComposerOpen(true)}
          />
        );
      }

      if (activeBook === 'diary') {
        const entry = diaryEntries[pageNum - 1] ?? diaryEntries[0] ?? {
          id: 1,
          question: '',
          answer: '',
        };
        return (
          <DiaryPage
            pageNumber={pageNum}
            totalPages={diaryEntries.length}
            entry={entry}
            isAsking={diaryAskingPage === pageNum}
            onAskQuestion={handleAskDiary}
            onAddFreshPage={handleAddDiaryPage}
          />
        );
      }

      if (activeBook === 'world-time') {
        const country = WORLD_COUNTRIES[pageNum - 1] ?? WORLD_COUNTRIES[0];
        return (
          <WorldTimePage
            pageNumber={pageNum}
            totalPages={WORLD_COUNTRIES.length}
            country={country}
          />
        );
      }

      switch (pageNum) {
        case 1:
          return <Page01Intro onStartFlipping={() => jumpFn(2)} />;
        case 2:
          return <Page02Summary />;
        case 3:
          return <Page03Frontend />;
        case 4:
          return <Page04Backend />;
        case 5:
          return <Page05Interests />;
        case 6:
          return <Page06Education />;
        case 7:
          return <Page07Contact onShowToast={showToast} />;
        default:
          return <Page01Intro onStartFlipping={() => jumpFn(2)} />;
      }
    },
    [
      activeBook,
      authErrorCode,
      diaryAskingPage,
      diaryEntries,
      guestbookNotes,
      handleAddDiaryPage,
      handleAskDiary,
      handleRetryAnonAuth,
      loadingNotes,
      showToast,
      yourWordsTotalPages,
    ]
  );

  const goToPage = useCallback(
    (targetPage: number, overrideMaxPages?: number) => {
      if (bookStage !== 'open') return;
      const maxAllowed = overrideMaxPages ?? totalPages;
      const clamped = Math.max(1, Math.min(maxAllowed, targetPage));

      if (clamped === currentPage) return;

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (flipTimerRef.current !== null) {
        window.clearTimeout(flipTimerRef.current);
        flipTimerRef.current = null;
      }

      if (prefersReducedMotion) {
        setTurningLeaf(null);
        setCurrentPage(clamped);
        return;
      }

      const direction = clamped > currentPage ? 'forward' : 'backward';
      const seq = ++flipSeqRef.current;

      if (direction === 'forward') {
        const outgoingPage = currentPage;
        setTurningLeaf({
          pageNumber: outgoingPage,
          underlayPageNumber: clamped,
          direction: 'forward',
          key: seq,
          content: renderPageContent(outgoingPage, goToPage),
        });
        setCurrentPage(clamped);
      } else {
        setTurningLeaf({
          pageNumber: clamped,
          underlayPageNumber: currentPage,
          direction: 'backward',
          key: seq,
          content: renderPageContent(clamped, goToPage),
        });
        setCurrentPage(clamped);
      }

      flipTimerRef.current = window.setTimeout(() => {
        setTurningLeaf(null);
        flipTimerRef.current = null;
      }, FLIP_DURATION_MS);
    },
    [bookStage, currentPage, renderPageContent, totalPages]
  );

  goToPageRef.current = goToPage;

  useEffect(() => {
    return () => {
      clearStageTimers();
      if (flipTimerRef.current !== null) {
        window.clearTimeout(flipTimerRef.current);
      }
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearStageTimers]);

  const handlePrev = useCallback(() => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  }, [currentPage, goToPage]);

  const handleNext = useCallback(() => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1);
    }
  }, [currentPage, totalPages, goToPage]);

  const handleNoteCreated = useCallback(() => {
    setComposerOpen(false);
    const nextTotalPages = Math.max(1, Math.ceil((guestbookNotes.length + 1) / NOTES_PER_PAGE));
    showToast('Your sticky note has been pinned into Your Words!');
    if (nextTotalPages !== currentPage) {
      goToPage(nextTotalPages, nextTotalPages);
    }
  }, [currentPage, goToPage, guestbookNotes.length, showToast]);

  // Keyboard navigation: Left/Right arrows & 1-9 number keys
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (bookStage !== 'open' || composerOpen) return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
      } else if (event.key >= '1' && event.key <= '9') {
        const num = Number(event.key);
        if (num <= totalPages) {
          goToPage(num);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bookStage, composerOpen, goToPage, handleNext, handlePrev, totalPages]);

  // Mobile horizontal touch swipe gestures
  const handleTouchStart = (event: React.TouchEvent) => {
    if (bookStage !== 'open' || composerOpen || event.touches.length !== 1) return;
    const touch = event.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (bookStage !== 'open' || composerOpen || !touchStartRef.current) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const isWinterOpen = activeBook === 'winter' && bookStage === 'open';
  if (
    bookStage === 'shelf' ||
    bookStage === 'pulling' ||
    bookStage === 'returning' ||
    isWinterOpen
  ) {
    return (
      <>
        <BookshelfStage
          pullingBook={bookStage === 'pulling' ? activeBook : null}
          pullingScrollIndex={
            bookStage === 'pulling' && activeBook === 'scrolls' ? activeScrollIndex : null
          }
          returningBook={bookStage === 'returning' ? activeBook : null}
          paused={isWinterOpen}
          onPickPortfolio={() => handlePickBook('portfolio')}
          onPickYourWords={() => handlePickBook('your-words')}
          onPickWinter={handlePickWinter}
          onPickDiary={() => handlePickBook('diary')}
          onPickWorldTime={() => handlePickBook('world-time')}
          onPickScroll={handlePickScroll}
          onReturnComplete={handleReturnComplete}
        />
        {isWinterOpen && (
          <div className="fixed inset-0 z-50">
            <ChroniclesOfWinterScene
              onBlastComplete={handleWinterBlastComplete}
              onExitEarly={handleWinterBlastComplete}
            />
          </div>
        )}
      </>
    );
  }

  const displayedBasePage = turningLeaf ? turningLeaf.underlayPageNumber : currentPage;
  const isOpeningCover = bookStage === 'opening';

  if (activeBook === 'scrolls') {
    return (
      <div className="desk-backdrop flex flex-col items-center h-[100dvh] overflow-y-hidden overflow-x-clip pt-[max(0.5rem,env(safe-area-inset-top))] pb-[max(1.25rem,calc(env(safe-area-inset-bottom)+0.75rem))] sm:py-6 pl-2 pr-3 sm:px-6">
        <div
          className={`w-full flex justify-center transition-opacity duration-500 ${
            isOpeningCover ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <TopBar
            bookType="portfolio"
            onSelectPageOne={handleBackToShelf}
            onBackToShelf={handleBackToShelf}
          />
        </div>

        <main className="w-full max-w-[940px] mx-auto flex-1 min-h-0 flex flex-col pb-1 sm:pb-2">
          <ProjectScrollView
            activeScrollIndex={activeScrollIndex}
            isOpeningScroll={isOpeningCover}
            onSelectScroll={handleSelectScrollInView}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="desk-backdrop flex flex-col items-center h-[100dvh] overflow-y-hidden overflow-x-clip lg:h-auto lg:min-h-screen lg:overflow-visible pt-[max(0.5rem,env(safe-area-inset-top))] pb-[max(1.25rem,calc(env(safe-area-inset-bottom)+0.75rem))] sm:py-8 pl-2 pr-3 sm:px-6">
      {/* Floating Top Header Bar */}
      <div
        className={`w-full flex justify-center transition-opacity duration-500 ${
          isOpeningCover ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <TopBar
          bookType={activeBook}
          onSelectPageOne={() => goToPage(1)}
          onBackToShelf={handleBackToShelf}
          onOpenPenComposer={
            activeBook === 'your-words' ? () => setComposerOpen(true) : undefined
          }
          onAddDiaryPage={activeBook === 'diary' ? handleAddDiaryPage : undefined}
        />
      </div>

      {/* Mobile / Tablet Top Bookmark Tabs */}
      <div
        className={`w-full flex justify-center transition-opacity duration-500 ${
          isOpeningCover ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <NotebookTabs
          currentPage={currentPage}
          tabs={activeTabs}
          bookType={activeBook}
          onSelectPage={(p) => goToPage(p)}
          variant="mobile"
        />
      </div>

      {/* Main Notebook Flipbook Workspace */}
      <main
        className={`w-full max-w-[1090px] mx-auto flex-1 min-h-0 lg:flex-initial flex items-stretch lg:items-start justify-center pb-2 sm:pb-0 ${
          isOpeningCover ? 'animate-notebook-reveal' : ''
        }`}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="w-full max-w-[940px] flex items-stretch lg:items-start h-full lg:h-auto">
          <NotebookPageShell
            pageNumber={currentPage}
            totalPages={totalPages}
            pageLabel={activeTabs[currentPage - 1]?.shortTitle}
            bookType={activeBook}
            turningLeaf={turningLeaf}
            isOpeningCover={isOpeningCover}
            onPrev={handlePrev}
            onNext={handleNext}
            onGoToPage={(p) => goToPage(p)}
          >
            {renderPageContent(displayedBasePage, (p) => goToPage(p))}
          </NotebookPageShell>
        </div>

        {/* Desktop Right-Edge Protruding Bookmark Tabs */}
        <div
          className={`transition-opacity duration-500 ${
            isOpeningCover ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <NotebookTabs
            currentPage={currentPage}
            tabs={activeTabs}
            bookType={activeBook}
            onSelectPage={(p) => goToPage(p)}
            variant="desktop"
          />
        </div>
      </main>

      {/* Sticky Note Composer Modal (Triggered by Pen Icon in Your Words) */}
      {activeBook === 'your-words' && (
        <StickyNoteComposerModal
          isOpen={composerOpen}
          user={anonUser}
          authErrorCode={authErrorCode}
          onAuthSuccess={(u) => {
            setAnonUser(u);
            setAuthErrorCode(null);
          }}
          onAuthError={(code) => setAuthErrorCode(code)}
          onClose={() => setComposerOpen(false)}
          onNoteCreated={handleNoteCreated}
          onFatalError={(err) => setFatalFirestoreError(err)}
        />
      )}

      {/* Floating Sky-Blue Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-[max(1.25rem,calc(env(safe-area-inset-bottom)+0.75rem))] right-5 z-[60] inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#0284C7] text-white text-xs sm:text-sm font-semibold shadow-[0_12px_30px_-8px_rgba(2,132,199,0.5)] border border-[#7DD3FC]"
        >
          <CheckIcon className="w-4 h-4 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
