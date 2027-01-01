import { useMemo, useRef, useState } from 'react';
import { Check, ListFilter, Search, X } from 'lucide-react';
import { articleTypes } from '@/lib/article-types';
import type { Locale } from '@/lib/site-url';
import { searchText, type ArchivePost } from './archive';

interface TopicFilterProps {
  posts: ArchivePost[];
  locale: Locale;
  selected: string;
  onSelect: (tag: string) => void;
}

export function TopicFilter({ posts, locale, selected, onSelect }: TopicFilterProps) {
  const fr = locale === 'fr';
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const topics = useMemo(() => {
    if (!open) return [];
    const counts = new Map<string, number>();
    for (const { tags } of posts) {
      for (const tag of new Set(tags)) {
        if (!articleTypes.includes(tag)) counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return [...counts].sort(([a, x], [b, y]) => y - x || a.localeCompare(b, locale));
  }, [posts, locale, open]);
  const term = searchText(query.trim());
  const choices = topics.filter(([tag]) => searchText(tag).includes(term));

  function show() {
    setOpen(true);
    dialog.current?.showModal();
    input.current?.focus();
  }

  function choose(tag: string) {
    dialog.current?.close();
    onSelect(selected === tag ? '' : tag);
  }

  return (
    <>
      <button type="button" className="archive-topics" onClick={show} aria-haspopup="dialog" aria-expanded={open}>
        <ListFilter size={18} aria-hidden />{fr ? 'Sujets' : 'Topics'}
        {selected && <span className="topic-selected" aria-hidden="true" />}
      </button>
      <dialog ref={dialog} className="topic-picker" aria-labelledby="topics-heading"
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        onClose={() => { setOpen(false); setQuery(''); }}>
        <div>
          <header>
            <h2 id="topics-heading">{fr ? 'Filtrer par sujet' : 'Filter by topic'}</h2>
            <button type="button" onClick={() => dialog.current?.close()} aria-label={fr ? 'Fermer' : 'Close'}>
              <X size={20} aria-hidden />
            </button>
          </header>
          <label className="archive-search">
            <Search size={18} aria-hidden />
            <input ref={input} type="search" value={query} onChange={event => setQuery(event.target.value)}
              onKeyDown={event => {
                if (event.key !== 'Enter' || event.nativeEvent.isComposing || !term) return;
                const match = choices.length === 1 ? choices[0] : choices.find(([tag]) => searchText(tag) === term);
                if (match) {
                  event.preventDefault();
                  choose(match[0]);
                }
              }}
              aria-label={fr ? 'Rechercher un sujet' : 'Search topics'}
              placeholder={fr ? 'Rechercher un sujet' : 'Search topics'} />
          </label>
          {open && (
            <div className="topic-options">
              {!choices.length && <p role="status">{fr ? 'Aucun sujet trouvé.' : 'No topics found.'}</p>}
              {choices.map(([tag, count]) => (
                <button key={tag} type="button" aria-pressed={selected === tag} onClick={() => choose(tag)}>
                  {tag}
                  {selected === tag && <Check size={16} aria-hidden />}
                  <span>{count}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
