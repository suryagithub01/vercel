import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Bold,
  CheckCircle2,
  Code2,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  FileCode2,
  HelpCircle,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Minus,
  PlaySquare,
  Plus,
  Quote,
  Search,
  Sparkles,
  Trash2,
  Underline,
  Upload,
} from 'lucide-react';
import { BlogFaqItem, ManagedInsight, sanitizeUrl } from '../store/cmsStore';
import {
  estimateReadTime,
  evaluateBlogSeo,
  getArticleSlug,
  slugify,
} from '../utils/blogSeo';
import {
  evaluateReadability,
  extractRichHeadings,
  renderRichBlogBlock,
} from '../utils/blogFormatter';

interface AdminBlogManagerProps {
  insights: ManagedInsight[];
  saving: boolean;
  onSaveInsights: (nextInsights: ManagedInsight[], label: string) => Promise<void>;
  onOpenArticle: (slug: string) => void;
}

export const AdminBlogManager: React.FC<AdminBlogManagerProps> = ({
  insights,
  saving,
  onSaveInsights,
  onOpenArticle,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [slugTouched, setSlugTouched] = useState(false);
  const [category, setCategory] = useState('Brand Strategy');
  const [excerpt, setExcerpt] = useState('');
  const [bodyText, setBodyText] = useState('');
  const [editorMode, setEditorMode] = useState<'write' | 'preview'>('write');
  const [sidebarTab, setSidebarTab] = useState<'seo' | 'readability' | 'outline'>('seo');
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [takeawaysText, setTakeawaysText] = useState('');
  const [faqs, setFaqs] = useState<BlogFaqItem[]>([]);

  // Google SEO & E-E-A-T fields
  const [seoTitle, setSeoTitle] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [focusKeyword, setFocusKeyword] = useState('');
  const [tagsText, setTagsText] = useState('');
  const [featuredImage, setFeaturedImage] = useState('');
  const [featuredImageAlt, setFeaturedImageAlt] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [authorName, setAuthorName] = useState('Veralica Strategy Desk');
  const [authorRole, setAuthorRole] = useState('Brand Strategy & Search Architecture');
  const [authorBio, setAuthorBio] = useState(
    'Senior partners advising mid-market and enterprise leadership teams on brand positioning, technical SEO, and measurable demand capture.',
  );
  const [canonicalUrl, setCanonicalUrl] = useState('');
  const [noIndex, setNoIndex] = useState(false);
  const [published, setPublished] = useState(true);

  const parsedBody = useMemo(
    () =>
      bodyText
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean),
    [bodyText],
  );

  const parsedTakeaways = useMemo(
    () =>
      takeawaysText
        .split('\n')
        .map((l) => l.replace(/^[-*•]\s*/, '').trim())
        .filter(Boolean),
    [takeawaysText],
  );

  const parsedTags = useMemo(
    () =>
      tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    [tagsText],
  );

  const effectiveSlug = slugify(slug || title);
  const readTime = estimateReadTime(parsedBody.length > 0 ? parsedBody : [excerpt]);

  const draftForSeo: Partial<ManagedInsight> = useMemo(
    () => ({
      title,
      slug: effectiveSlug,
      seoTitle,
      metaDescription,
      excerpt,
      focusKeyword,
      tags: parsedTags,
      featuredImage,
      featuredImageAlt,
      authorName,
      authorRole,
      body: parsedBody,
      keyTakeaways: parsedTakeaways,
      faqs,
    }),
    [
      title,
      effectiveSlug,
      seoTitle,
      metaDescription,
      excerpt,
      focusKeyword,
      parsedTags,
      featuredImage,
      featuredImageAlt,
      authorName,
      authorRole,
      parsedBody,
      parsedTakeaways,
      faqs,
    ],
  );

  const seoEval = useMemo(() => evaluateBlogSeo(draftForSeo), [draftForSeo]);
  const readability = useMemo(() => evaluateReadability(parsedBody), [parsedBody]);
  const outlineHeadings = useMemo(() => extractRichHeadings(parsedBody), [parsedBody]);

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setSlug('');
    setSlugTouched(false);
    setCategory('Brand Strategy');
    setExcerpt('');
    setBodyText('');
    setTakeawaysText('');
    setFaqs([]);
    setSeoTitle('');
    setMetaDescription('');
    setFocusKeyword('');
    setTagsText('');
    setFeaturedImage('');
    setFeaturedImageAlt('');
    setAuthorName('Veralica Strategy Desk');
    setAuthorRole('Brand Strategy & Search Architecture');
    setAuthorBio(
      'Senior partners advising mid-market and enterprise leadership teams on brand positioning, technical SEO, and measurable demand capture.',
    );
    setCanonicalUrl('');
    setNoIndex(false);
    setPublished(true);
  };

  const loadForEdit = (article: ManagedInsight) => {
    setEditingId(article.id);
    setTitle(article.title);
    setSlug(getArticleSlug(article));
    setSlugTouched(true);
    setCategory(article.category);
    setExcerpt(article.excerpt);
    setBodyText(article.body.join('\n\n'));
    setTakeawaysText((article.keyTakeaways || []).join('\n'));
    setFaqs(article.faqs ? article.faqs.map((f) => ({ ...f })) : []);
    setSeoTitle(article.seoTitle || '');
    setMetaDescription(article.metaDescription || '');
    setFocusKeyword(article.focusKeyword || '');
    setTagsText((article.tags || []).join(', '));
    setFeaturedImage(article.featuredImage || '');
    setFeaturedImageAlt(article.featuredImageAlt || '');
    setAuthorName(article.authorName || 'Veralica Strategy Desk');
    setAuthorRole(article.authorRole || 'Brand Strategy & Search Architecture');
    setAuthorBio(article.authorBio || '');
    setCanonicalUrl(article.canonicalUrl || '');
    setNoIndex(Boolean(article.noIndex));
    setPublished(article.published !== false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const wrapSelection = (before: string, after: string, fallback: string) => {
    const el = textareaRef.current;
    if (!el) {
      setBodyText((prev) => `${prev}${prev ? '\n\n' : ''}${before}${fallback}${after}`);
      return;
    }
    const start = el.selectionStart ?? bodyText.length;
    const end = el.selectionEnd ?? bodyText.length;
    const selected = bodyText.slice(start, end) || fallback;
    const next = `${bodyText.slice(0, start)}${before}${selected}${after}${bodyText.slice(end)}`;
    setBodyText(next);
    window.requestAnimationFrame(() => {
      el.focus();
      const cursorStart = start + before.length;
      el.setSelectionRange(cursorStart, cursorStart + selected.length);
    });
  };

  const applyHeadingPrefix = (prefix: string, placeholder: string) => {
    const el = textareaRef.current;
    if (!el) {
      setBodyText((prev) => `${prev ? `${prev.trim()}\n\n` : ''}${prefix}${placeholder}`);
      return;
    }
    const start = el.selectionStart ?? bodyText.length;
    const end = el.selectionEnd ?? bodyText.length;
    const selected = bodyText.slice(start, end).trim().replace(/^#{1,4}\s+/, '') || placeholder;
    const padBefore = start > 0 && !bodyText.slice(0, start).endsWith('\n\n') ? '\n\n' : '';
    const padAfter = end < bodyText.length && !bodyText.slice(end).startsWith('\n\n') ? '\n\n' : '';
    const insertion = `${padBefore}${prefix}${selected}${padAfter}`;
    setBodyText(`${bodyText.slice(0, start)}${insertion}${bodyText.slice(end)}`);
    window.requestAnimationFrame(() => {
      el.focus();
    });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadError('');
    setUploadingImage(true);
    try {
      const form = new FormData();
      form.append('file', file);
      const res = await fetch('/api/media', {
        method: 'POST',
        credentials: 'same-origin',
        body: form,
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setUploadError(data.error || 'Image upload failed. You can also paste an image URL.');
        return;
      }
      setFeaturedImage(data.url);
      if (!featuredImageAlt.trim() && title.trim()) {
        setFeaturedImageAlt(title.trim());
      }
    } catch {
      setUploadError('Upload endpoint unavailable in local dev. Deploy to Vercel or paste an image URL.');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !excerpt.trim()) return;

    const nowIso = new Date().toISOString();
    const finalBody = parsedBody.length > 0 ? parsedBody : [excerpt.trim()];
    const cleanFaqs = faqs
      .map((f) => ({ question: f.question.trim(), answer: f.answer.trim() }))
      .filter((f) => f.question && f.answer);

    const commonFields: Partial<ManagedInsight> = {
      title: title.trim(),
      slug: effectiveSlug || `post-${Date.now()}`,
      category,
      readTime,
      excerpt: excerpt.trim(),
      body: finalBody,
      published,
      seoTitle: seoTitle.trim() || undefined,
      metaDescription: metaDescription.trim() || undefined,
      focusKeyword: focusKeyword.trim() || undefined,
      tags: parsedTags.length > 0 ? parsedTags : undefined,
      canonicalUrl: canonicalUrl.trim() ? sanitizeUrl(canonicalUrl) || undefined : undefined,
      noIndex,
      featuredImage: featuredImage.trim() ? sanitizeUrl(featuredImage) || undefined : undefined,
      featuredImageAlt: featuredImageAlt.trim() || undefined,
      authorName: authorName.trim() || undefined,
      authorRole: authorRole.trim() || undefined,
      authorBio: authorBio.trim() || undefined,
      keyTakeaways: parsedTakeaways.length > 0 ? parsedTakeaways : undefined,
      faqs: cleanFaqs.length > 0 ? cleanFaqs : undefined,
      updatedAt: nowIso,
    };

    if (editingId) {
      const next = insights.map((a) =>
        a.id === editingId ? { ...a, ...commonFields } : a,
      );
      await onSaveInsights(next, 'SEO Blog post updated');
    } else {
      const created: ManagedInsight = {
        id: `post-${Date.now()}`,
        date: new Date().toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        }),
        publishedAt: nowIso,
        title: title.trim(),
        category,
        readTime,
        excerpt: excerpt.trim(),
        body: finalBody,
        ...commonFields,
      };
      await onSaveInsights([created, ...insights], 'SEO Blog post published');
    }

    resetForm();
  };

  const serpTitle = (seoTitle || title || 'Your Blog Post Title').trim().slice(0, 65);
  const serpDesc = (
    metaDescription ||
    excerpt ||
    'Write a clear, helpful 120–160 character meta description to improve click-through rate in Google Search.'
  )
    .trim()
    .slice(0, 165);
  const serpSlug = effectiveSlug || 'your-article-slug';

  const scoreTone =
    seoEval.score >= 80
      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
      : seoEval.score >= 55
        ? 'bg-amber-50 text-amber-800 border-amber-200'
        : 'bg-red-50 text-red-800 border-red-200';

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* LEFT COLUMN: Article Content & Structured Blocks */}
        <div className="xl:col-span-8 space-y-5">
          <section className="rounded-2xl border border-[#011F4B]/10 bg-white p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-[#011F4B]">
                {editingId ? 'Edit Blog Article' : 'Write New SEO Blog Post'}
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-xs font-semibold text-[#011F4B]/60 hover:text-[#011F4B] cursor-pointer"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                  Article Headline (H1) *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => {
                    const val = e.target.value;
                    setTitle(val);
                    if (!slugTouched) setSlug(slugify(val));
                  }}
                  placeholder="e.g., How B2B Brands Win Google AI Overviews in 2026"
                  className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2.5 text-sm font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2.5 text-sm"
                >
                  <option>Brand Strategy</option>
                  <option>Performance Growth</option>
                  <option>Content Strategy</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                SEO URL Slug
              </label>
              <div className="flex items-center rounded-lg border border-[#011F4B]/15 overflow-hidden">
                <span className="bg-[#F7F8FA] px-3 py-2 font-mono text-xs text-[#011F4B]/55 border-r border-[#011F4B]/10">
                  /blog/
                </span>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setSlug(e.target.value);
                  }}
                  placeholder="your-seo-url-slug"
                  className="flex-1 px-3 py-2 font-mono text-xs text-[#011F4B] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                Article Excerpt / Summary *
              </label>
              <textarea
                rows={2}
                required
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Concise 1–2 sentence executive summary shown on blog cards and article intro..."
                className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2.5 text-sm"
              />
            </div>

            {/* WordPress-Style Rich Formatting Toolbar + Write / Preview Tabs */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75">
                  Full Article Body ({seoEval.wordCount} words · {readTime})
                </label>
                <div className="inline-flex rounded-lg border border-[#011F4B]/12 bg-[#F7F8FA] p-0.5 text-[11px] font-semibold">
                  <button
                    type="button"
                    onClick={() => setEditorMode('write')}
                    className={`rounded-md px-3 py-1 transition-colors cursor-pointer ${
                      editorMode === 'write'
                        ? 'bg-[#011F4B] text-white'
                        : 'text-[#011F4B]/65 hover:text-[#011F4B]'
                    }`}
                  >
                    Write
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditorMode('preview')}
                    className={`rounded-md px-3 py-1 transition-colors cursor-pointer ${
                      editorMode === 'preview'
                        ? 'bg-[#011F4B] text-white'
                        : 'text-[#011F4B]/65 hover:text-[#011F4B]'
                    }`}
                  >
                    Visual Preview
                  </button>
                </div>
              </div>

              {editorMode === 'write' ? (
                <div className="overflow-hidden rounded-xl border border-[#011F4B]/15 bg-white">
                  {/* Formatting Toolbar */}
                  <div className="flex flex-wrap items-center gap-1 border-b border-[#011F4B]/10 bg-[#F7F8FA] px-2.5 py-2">
                    {[
                      { label: 'H1', title: 'Heading 1 (use sparingly — Title is already H1)', fn: () => applyHeadingPrefix('# ', 'Main Heading') },
                      { label: 'H2', title: 'Heading 2 (Main Section)', fn: () => applyHeadingPrefix('## ', 'Section Heading') },
                      { label: 'H3', title: 'Heading 3 (Sub-section)', fn: () => applyHeadingPrefix('### ', 'Subheading') },
                      { label: 'H4', title: 'Heading 4 (Minor label)', fn: () => applyHeadingPrefix('#### ', 'Minor Heading') },
                    ].map((h) => (
                      <button
                        key={h.label}
                        type="button"
                        title={h.title}
                        onClick={h.fn}
                        className="rounded-md border border-[#011F4B]/12 bg-white px-2 py-1 font-mono text-[11px] font-bold text-[#011F4B] hover:border-[#06C1A6] hover:bg-[#06C1A6]/10 cursor-pointer"
                      >
                        {h.label}
                      </button>
                    ))}

                    <span className="mx-1 h-4 w-px bg-[#011F4B]/15" />

                    <button
                      type="button"
                      title="Bold (**text**)"
                      onClick={() => wrapSelection('**', '**', 'bold text')}
                      className="rounded-md border border-[#011F4B]/12 bg-white p-1.5 text-[#011F4B] hover:border-[#06C1A6] cursor-pointer"
                    >
                      <Bold className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      title="Italic (*text*)"
                      onClick={() => wrapSelection('*', '*', 'italic text')}
                      className="rounded-md border border-[#011F4B]/12 bg-white p-1.5 text-[#011F4B] hover:border-[#06C1A6] cursor-pointer"
                    >
                      <Italic className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      title="Underline (__text__)"
                      onClick={() => wrapSelection('__', '__', 'underlined text')}
                      className="rounded-md border border-[#011F4B]/12 bg-white p-1.5 text-[#011F4B] hover:border-[#06C1A6] cursor-pointer"
                    >
                      <Underline className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      title="Insert Link ([text](https://...))"
                      onClick={() => wrapSelection('[', '](https://veralica.vercel.app)', 'anchor text')}
                      className="rounded-md border border-[#011F4B]/12 bg-white p-1.5 text-[#011F4B] hover:border-[#06C1A6] cursor-pointer"
                    >
                      <Link2 className="h-3.5 w-3.5" />
                    </button>

                    <span className="mx-1 h-4 w-px bg-[#011F4B]/15" />

                    <button
                      type="button"
                      title="Bullet List"
                      onClick={() => applyHeadingPrefix('- ', 'Key point one\n- Key point two')}
                      className="rounded-md border border-[#011F4B]/12 bg-white p-1.5 text-[#011F4B] hover:border-[#06C1A6] cursor-pointer"
                    >
                      <List className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      title="Numbered List"
                      onClick={() => applyHeadingPrefix('1. ', 'First step\n2. Second step')}
                      className="rounded-md border border-[#011F4B]/12 bg-white p-1.5 text-[#011F4B] hover:border-[#06C1A6] cursor-pointer"
                    >
                      <ListOrdered className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      title="Quote / Callout"
                      onClick={() => applyHeadingPrefix('> ', 'Key insight or executive quote.')}
                      className="rounded-md border border-[#011F4B]/12 bg-white p-1.5 text-[#011F4B] hover:border-[#06C1A6] cursor-pointer"
                    >
                      <Quote className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      title="Horizontal Divider"
                      onClick={() => applyHeadingPrefix('---', '')}
                      className="rounded-md border border-[#011F4B]/12 bg-white p-1.5 text-[#011F4B] hover:border-[#06C1A6] cursor-pointer"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>

                    <span className="mx-1 h-4 w-px bg-[#011F4B]/15" />

                    <button
                      type="button"
                      title="Code Block (```html ... ```)"
                      onClick={() =>
                        applyHeadingPrefix(
                          '```html\n',
                          '<!-- Your code snippet here -->\n<div class="cta">Hello World</div>\n```',
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-md border border-[#011F4B]/12 bg-white px-2 py-1 font-mono text-[10px] font-bold text-[#011F4B] hover:border-[#06C1A6] cursor-pointer"
                    >
                      <Code2 className="h-3.5 w-3.5 text-[#06C1A6]" />
                      <span>Code</span>
                    </button>
                    <button
                      type="button"
                      title="Safe HTML Block (tables, callouts, custom HTML)"
                      onClick={() =>
                        applyHeadingPrefix(
                          ':::html\n',
                          '<table>\n  <thead><tr><th>Feature</th><th>Benefit</th></tr></thead>\n  <tbody><tr><td>Automation</td><td>Saves 10+ hrs/week</td></tr></tbody>\n</table>\n:::',
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-md border border-[#011F4B]/12 bg-white px-2 py-1 font-mono text-[10px] font-bold text-[#011F4B] hover:border-[#06C1A6] cursor-pointer"
                    >
                      <FileCode2 className="h-3.5 w-3.5 text-[#06C1A6]" />
                      <span>HTML</span>
                    </button>
                    <button
                      type="button"
                      title="Embed YouTube / Vimeo / Loom Video"
                      onClick={() =>
                        applyHeadingPrefix('[embed](', 'https://www.youtube.com/watch?v=VIDEO_ID)')
                      }
                      className="inline-flex items-center gap-1 rounded-md border border-[#011F4B]/12 bg-white px-2 py-1 font-mono text-[10px] font-bold text-[#011F4B] hover:border-[#06C1A6] cursor-pointer"
                    >
                      <PlaySquare className="h-3.5 w-3.5 text-[#06C1A6]" />
                      <span>Embed</span>
                    </button>
                    <button
                      type="button"
                      title="Insert Inline Image"
                      onClick={() =>
                        applyHeadingPrefix('![Image description](', 'https://...)')
                      }
                      className="inline-flex items-center gap-1 rounded-md border border-[#011F4B]/12 bg-white px-2 py-1 font-mono text-[10px] font-bold text-[#011F4B] hover:border-[#06C1A6] cursor-pointer"
                    >
                      <ImagePlus className="h-3.5 w-3.5 text-[#06C1A6]" />
                      <span>Img</span>
                    </button>
                  </div>

                  <textarea
                    ref={textareaRef}
                    rows={12}
                    value={bodyText}
                    onChange={(e) => setBodyText(e.target.value)}
                    placeholder={`Write your full article here. Separate paragraphs with a blank line.\n\n## Why Structure Matters\n\nUse **bold**, *italic*, __underline__, and [links](https://...) directly, or highlight text and click the toolbar buttons above.`}
                    className="w-full px-4 py-3 text-sm leading-relaxed font-sans focus:outline-none"
                  />
                </div>
              ) : (
                <div className="min-h-[280px] max-h-[520px] overflow-y-auto rounded-xl border border-[#011F4B]/15 bg-white p-6 space-y-4">
                  <h1 className="font-display text-2xl font-extrabold text-[#011F4B]">
                    {title || 'Untitled Blog Post'}
                  </h1>
                  {parsedBody.length === 0 ? (
                    <p className="text-sm text-[#011F4B]/45 italic">
                      Start writing in the Write tab to preview your formatted WordPress-style article here.
                    </p>
                  ) : (
                    parsedBody.map((block, i) => renderRichBlogBlock(block, i))
                  )}
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1.5">
                Key Executive Takeaways (1 per line — boosts AI Overviews &amp; snippets)
              </label>
              <textarea
                rows={3}
                value={takeawaysText}
                onChange={(e) => setTakeawaysText(e.target.value)}
                placeholder="One crisp takeaway per line..."
                className="w-full rounded-lg border border-[#011F4B]/15 px-3.5 py-2 text-xs"
              />
            </div>
          </section>

          {/* Google SEO & E-E-A-T Metadata */}
          <section className="rounded-2xl border border-[#011F4B]/10 bg-white p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#06C1A6]" />
              <h2 className="font-display text-base font-bold text-[#011F4B]">
                Google SEO, Open Graph &amp; E-E-A-T Settings
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75">
                    SEO Title Tag
                  </label>
                  <span className="font-mono text-[10px] text-[#011F4B]/55">
                    {(seoTitle || title).trim().length} / 60
                  </span>
                </div>
                <input
                  type="text"
                  value={seoTitle}
                  onChange={(e) => setSeoTitle(e.target.value)}
                  placeholder="Defaults to Article Headline"
                  className="w-full rounded-lg border border-[#011F4B]/15 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1">
                  Primary Focus Keyword
                </label>
                <input
                  type="text"
                  value={focusKeyword}
                  onChange={(e) => setFocusKeyword(e.target.value)}
                  placeholder="e.g., B2B brand strategy"
                  className="w-full rounded-lg border border-[#011F4B]/15 px-3 py-2 text-xs"
                />
              </div>

              <div className="sm:col-span-2">
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75">
                    Meta Description
                  </label>
                  <span className="font-mono text-[10px] text-[#011F4B]/55">
                    {(metaDescription || excerpt).trim().length} / 160
                  </span>
                </div>
                <textarea
                  rows={2}
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  placeholder="Compelling 120–160 character summary for Google Search results..."
                  className="w-full rounded-lg border border-[#011F4B]/15 px-3 py-2 text-xs"
                />
              </div>

              <div className="sm:col-span-2 rounded-xl border border-[#011F4B]/12 bg-[#F7F8FA] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <ImagePlus className="h-4 w-4 text-[#06C1A6]" />
                    <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#011F4B]">
                      Featured Blog Image (1200×630)
                    </span>
                  </div>
                  <label className="inline-flex items-center gap-1.5 rounded-lg bg-[#011F4B] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-white hover:bg-[#023877] cursor-pointer">
                    <Upload className="h-3.5 w-3.5 text-[#06C1A6]" />
                    <span>{uploadingImage ? 'Uploading...' : 'Upload Image'}</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/gif"
                      onChange={handleImageUpload}
                      disabled={uploadingImage}
                      className="hidden"
                    />
                  </label>
                </div>

                {uploadError && (
                  <p className="text-[11px] text-red-700 font-medium">{uploadError}</p>
                )}

                <div className="space-y-1.5">
                  <span className="block text-[10px] font-mono font-semibold uppercase tracking-[0.12em] text-[#011F4B]/55">
                    Or Pick a 1-Click Branded Cover:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { label: 'Brand Strategy', path: '/images/blog-brand.svg' },
                      { label: 'SEO & Growth', path: '/images/blog-seo.svg' },
                      { label: 'CRM / ERP SaaS', path: '/images/blog-saas.svg' },
                      { label: 'Content Authority', path: '/images/blog-content.svg' },
                    ].map((preset) => (
                      <button
                        key={preset.path}
                        type="button"
                        onClick={() => {
                          setFeaturedImage(preset.path);
                          if (!featuredImageAlt.trim() && title.trim()) {
                            setFeaturedImageAlt(title.trim());
                          }
                        }}
                        className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                          featuredImage === preset.path
                            ? 'border-[#06C1A6] bg-[#06C1A6]/15 text-[#011F4B]'
                            : 'border-[#011F4B]/15 bg-white text-[#011F4B]/75 hover:border-[#06C1A6]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                {featuredImage && sanitizeUrl(featuredImage) && (
                  <div className="relative overflow-hidden rounded-lg border border-[#011F4B]/10 bg-white">
                    <img
                      src={sanitizeUrl(featuredImage)}
                      alt={featuredImageAlt || 'Featured preview'}
                      className="h-40 w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setFeaturedImage('')}
                      className="absolute top-2 right-2 rounded-md bg-[#011F4B]/85 px-2.5 py-1 text-[10px] font-semibold uppercase text-white hover:bg-red-700 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#011F4B]/70 mb-1">
                      Or Paste Image URL
                    </label>
                    <input
                      type="text"
                      value={featuredImage}
                      onChange={(e) => setFeaturedImage(e.target.value)}
                      placeholder="https://... or /api/media?path=..."
                      className="w-full rounded-lg border border-[#011F4B]/15 bg-white px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#011F4B]/70 mb-1">
                      Image Alt Text (Google Image SEO)
                    </label>
                    <input
                      type="text"
                      value={featuredImageAlt}
                      onChange={(e) => setFeaturedImageAlt(e.target.value)}
                      placeholder="Descriptive alt text for accessibility & SEO"
                      className="w-full rounded-lg border border-[#011F4B]/15 bg-white px-3 py-2 text-xs"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1">
                  Author Name (E-E-A-T)
                </label>
                <input
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="w-full rounded-lg border border-[#011F4B]/15 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1">
                  Author Role / Credentials
                </label>
                <input
                  type="text"
                  value={authorRole}
                  onChange={(e) => setAuthorRole(e.target.value)}
                  className="w-full rounded-lg border border-[#011F4B]/15 px-3 py-2 text-xs"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1">
                  Author Bio (Displayed at bottom of article)
                </label>
                <input
                  type="text"
                  value={authorBio}
                  onChange={(e) => setAuthorBio(e.target.value)}
                  className="w-full rounded-lg border border-[#011F4B]/15 px-3 py-2 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1">
                  Secondary Tags (comma-separated)
                </label>
                <input
                  type="text"
                  value={tagsText}
                  onChange={(e) => setTagsText(e.target.value)}
                  placeholder="SEO, Brand Architecture, B2B Growth"
                  className="w-full rounded-lg border border-[#011F4B]/15 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/75 mb-1">
                  Canonical URL (Optional Override)
                </label>
                <input
                  type="url"
                  value={canonicalUrl}
                  onChange={(e) => setCanonicalUrl(e.target.value)}
                  placeholder="Auto-generated if left blank"
                  className="w-full rounded-lg border border-[#011F4B]/15 px-3 py-2 text-xs"
                />
              </div>
            </div>

            {/* FAQ Schema Builder */}
            <div className="pt-4 border-t border-[#011F4B]/8 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <HelpCircle className="h-4 w-4 text-[#06C1A6]" />
                  <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#011F4B]">
                    FAQ Schema (JSON-LD Rich Results)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setFaqs([...faqs, { question: '', answer: '' }])}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#011F4B]/15 px-2.5 py-1 text-xs font-semibold text-[#011F4B] hover:bg-[#F7F8FA] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5 text-[#06C1A6]" />
                  <span>Add FAQ</span>
                </button>
              </div>
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#011F4B]/10 bg-[#F7F8FA] p-3 space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={faq.question}
                      onChange={(e) =>
                        setFaqs(
                          faqs.map((f, i) => (i === idx ? { ...f, question: e.target.value } : f)),
                        )
                      }
                      placeholder="Question..."
                      className="flex-1 rounded-md border border-[#011F4B]/15 bg-white px-2.5 py-1.5 text-xs font-semibold"
                    />
                    <button
                      type="button"
                      onClick={() => setFaqs(faqs.filter((_, i) => i !== idx))}
                      className="rounded-md p-1.5 text-[#011F4B]/50 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={faq.answer}
                    onChange={(e) =>
                      setFaqs(
                        faqs.map((f, i) => (i === idx ? { ...f, answer: e.target.value } : f)),
                      )
                    }
                    placeholder="Clear, direct answer..."
                    className="w-full rounded-md border border-[#011F4B]/15 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#011F4B]/8 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-5">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#011F4B] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={published}
                    onChange={(e) => setPublished(e.target.checked)}
                  />
                  <span>Published (live on site &amp; sitemap)</span>
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-medium text-[#011F4B]/70 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={noIndex}
                    onChange={(e) => setNoIndex(e.target.checked)}
                  />
                  <span>Hide from Google (noindex)</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-[#011F4B] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#023877] disabled:opacity-60 cursor-pointer"
              >
                <Plus className="h-4 w-4 text-[#06C1A6]" />
                <span>{saving ? 'Publishing...' : editingId ? 'Update Blog Post' : 'Publish Blog Post'}</span>
              </button>
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN: Live Google SERP Preview & SEO Score Checklist */}
        <div className="xl:col-span-4 space-y-5">
          <div className="rounded-2xl border border-[#011F4B]/10 bg-white p-5 space-y-3">
            <div className="flex items-center gap-2">
              <Search className="h-4 w-4 text-[#06C1A6]" />
              <h3 className="font-display text-sm font-bold text-[#011F4B]">
                Live Google Search Preview
              </h3>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#FAFAFA] p-4 space-y-1">
              <p className="text-[11px] text-slate-600 truncate">
                {window.location.origin} › blog › {serpSlug}
              </p>
              <p className="text-[15px] font-medium leading-snug text-[#1A0DAB] break-words">
                {serpTitle} | VERALICA
              </p>
              <p className="text-xs leading-relaxed text-[#4D5156] break-words">{serpDesc}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#011F4B]/10 bg-white p-5 space-y-4">
            {/* Yoast-Style Tab Switcher: SEO | Readability | Structure Outline */}
            <div className="grid grid-cols-3 gap-1 rounded-xl bg-[#F7F8FA] p-1 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setSidebarTab('seo')}
                className={`rounded-lg py-1.5 transition-colors cursor-pointer ${
                  sidebarTab === 'seo'
                    ? 'bg-[#011F4B] text-white'
                    : 'text-[#011F4B]/65 hover:text-[#011F4B]'
                }`}
              >
                SEO ({seoEval.score})
              </button>
              <button
                type="button"
                onClick={() => setSidebarTab('readability')}
                className={`rounded-lg py-1.5 transition-colors cursor-pointer ${
                  sidebarTab === 'readability'
                    ? 'bg-[#011F4B] text-white'
                    : 'text-[#011F4B]/65 hover:text-[#011F4B]'
                }`}
              >
                Read ({readability.score})
              </button>
              <button
                type="button"
                onClick={() => setSidebarTab('outline')}
                className={`rounded-lg py-1.5 transition-colors cursor-pointer ${
                  sidebarTab === 'outline'
                    ? 'bg-[#011F4B] text-white'
                    : 'text-[#011F4B]/65 hover:text-[#011F4B]'
                }`}
              >
                H1-H3 ({outlineHeadings.length + 1})
              </button>
            </div>

            {sidebarTab === 'seo' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold text-[#011F4B]">
                    Google SEO &amp; E-E-A-T
                  </h3>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-xs font-bold ${scoreTone}`}
                  >
                    {seoEval.score} / 100
                  </span>
                </div>
                <div className="space-y-2.5">
                  {seoEval.checks.map((c) => (
                    <div key={c.id} className="flex items-start gap-2 text-xs">
                      {c.status === 'pass' ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle
                          className={`h-4 w-4 shrink-0 mt-0.5 ${
                            c.status === 'warn' ? 'text-amber-500' : 'text-red-500'
                          }`}
                        />
                      )}
                      <div>
                        <p className="font-semibold text-[#011F4B]">{c.label}</p>
                        <p className="text-[11px] text-[#011F4B]/60 leading-snug">{c.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {sidebarTab === 'readability' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold text-[#011F4B]">
                    Readability Analysis
                  </h3>
                  <span className="rounded-full border border-[#06C1A6]/40 bg-[#06C1A6]/12 px-2.5 py-0.5 font-mono text-xs font-bold text-[#025682]">
                    {readability.gradeLabel}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-center">
                  <div className="rounded-lg bg-[#F7F8FA] p-2.5">
                    <p className="font-mono text-[10px] uppercase text-[#011F4B]/50">Avg Sentence</p>
                    <p className="font-display text-sm font-bold text-[#011F4B]">
                      {readability.avgSentenceWords} words
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#F7F8FA] p-2.5">
                    <p className="font-mono text-[10px] uppercase text-[#011F4B]/50">Subheadings</p>
                    <p className="font-display text-sm font-bold text-[#011F4B]">
                      {readability.headingCount} sections
                    </p>
                  </div>
                </div>
                <div className="space-y-2.5">
                  {readability.checks.map((c) => (
                    <div key={c.id} className="flex items-start gap-2 text-xs">
                      {c.status === 'pass' ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle
                          className={`h-4 w-4 shrink-0 mt-0.5 ${
                            c.status === 'warn' ? 'text-amber-500' : 'text-red-500'
                          }`}
                        />
                      )}
                      <div>
                        <p className="font-semibold text-[#011F4B]">{c.label}</p>
                        <p className="text-[11px] text-[#011F4B]/60 leading-snug">{c.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {sidebarTab === 'outline' && (
              <div className="space-y-2.5">
                <h3 className="font-display text-sm font-bold text-[#011F4B]">
                  Document Heading Structure
                </h3>
                <div className="space-y-1.5 max-h-72 overflow-y-auto text-xs">
                  <div className="flex items-start gap-2 rounded-lg bg-[#011F4B]/6 px-2.5 py-1.5">
                    <span className="font-mono text-[10px] font-bold text-[#025682] shrink-0">H1</span>
                    <span className="font-semibold text-[#011F4B] truncate">
                      {title || 'Article Headline'}
                    </span>
                  </div>
                  {outlineHeadings.length === 0 ? (
                    <p className="text-[11px] text-[#011F4B]/55 py-2">
                      Add H2 / H3 headings using the toolbar to build a clean Google-friendly outline.
                    </p>
                  ) : (
                    outlineHeadings.map((h, i) => (
                      <div
                        key={`${h.id}-${i}`}
                        style={{ paddingLeft: `${(h.level - 1) * 10}px` }}
                        className="flex items-start gap-2 py-1"
                      >
                        <span className="font-mono text-[10px] font-bold text-[#06C1A6] shrink-0">
                          H{h.level}
                        </span>
                        <span className="text-[#011F4B]/80 truncate">{h.text}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </form>

      {/* EXISTING ARTICLES LIST */}
      <section className="space-y-3">
        <h3 className="font-display text-sm font-bold uppercase tracking-[0.12em] text-[#011F4B]/65">
          All Blog Posts ({insights.length})
        </h3>
        {insights.map((article) => {
          const isPub = article.published !== false;
          const postSlug = getArticleSlug(article);
          const postScore = evaluateBlogSeo(article).score;
          return (
            <div
              key={article.id}
              className="rounded-xl border border-[#011F4B]/10 bg-white p-5 flex flex-wrap items-start justify-between gap-4"
            >
              <div className="space-y-1 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#06C1A6]">
                    {article.category} · {article.date}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                      isPub ? 'bg-[#06C1A6]/15 text-[#025682]' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {isPub ? 'Published' : 'Draft'}
                  </span>
                  <span className="rounded-full bg-[#011F4B]/6 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#011F4B]">
                    SEO {postScore}/100
                  </span>
                  {article.noIndex && (
                    <span className="rounded-full bg-amber-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-700">
                      noindex
                    </span>
                  )}
                </div>
                <h4 className="font-display text-sm font-bold text-[#011F4B]">{article.title}</h4>
                <p className="font-mono text-[11px] text-[#011F4B]/45">/blog/{postSlug}</p>
                <p className="text-xs text-[#011F4B]/65">{article.excerpt}</p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {isPub && (
                  <button
                    type="button"
                    aria-label="View live article"
                    onClick={() => onOpenArticle(postSlug)}
                    className="rounded-lg border border-[#011F4B]/10 p-2 text-[#011F4B]/60 hover:bg-[#F7F8FA] cursor-pointer"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  aria-label="Edit article"
                  onClick={() => loadForEdit(article)}
                  className="rounded-lg border border-[#011F4B]/10 p-2 text-[#011F4B]/60 hover:bg-[#F7F8FA] cursor-pointer"
                >
                  <Edit3 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label={isPub ? 'Unpublish' : 'Publish'}
                  onClick={() =>
                    onSaveInsights(
                      insights.map((a) =>
                        a.id === article.id ? { ...a, published: a.published === false } : a,
                      ),
                      'Blog visibility updated',
                    )
                  }
                  className="rounded-lg border border-[#011F4B]/10 p-2 text-[#011F4B]/60 hover:bg-[#F7F8FA] cursor-pointer"
                >
                  {isPub ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  aria-label="Delete article"
                  onClick={() =>
                    onSaveInsights(
                      insights.filter((a) => a.id !== article.id),
                      'Blog post deleted',
                    )
                  }
                  className="rounded-lg border border-[#011F4B]/10 p-2 text-[#011F4B]/45 hover:border-red-300 hover:bg-red-50 hover:text-red-700 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
};
