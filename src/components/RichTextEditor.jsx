import { useEffect, useRef, useState } from 'react';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import TextStyle from '@tiptap/extension-text-style';
import Color from '@tiptap/extension-color';
import Placeholder from '@tiptap/extension-placeholder';
import {
  ChevronDown,
  Link2,
  List,
  ListOrdered,
  Redo2,
  Undo2,
} from 'lucide-react';

const FontSizeTextStyle = TextStyle.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      fontSize: {
        default: null,
        parseHTML: (element) =>
          element.style.fontSize ? element.style.fontSize.replace('px', '') : null,
        renderHTML: (attributes) => {
          if (!attributes.fontSize) return {};
          return { style: `font-size: ${attributes.fontSize}px` };
        },
      },
    };
  },
});

const FONT_SIZES = [12, 14, 16, 18, 20, 24];

const TEXT_COLORS = [
  { label: 'Default', value: '#1f2937' },
  { label: 'Navy', value: '#0B1F3A' },
  { label: 'Blue', value: '#2563EB' },
  { label: 'Emerald', value: '#059669' },
  { label: 'Amber', value: '#D97706' },
  { label: 'Red', value: '#DC2626' },
  { label: 'Purple', value: '#7C3AED' },
  { label: 'Slate', value: '#64748B' },
];

export default function RichTextEditor({
  valueHtml,
  onChange,
  hasError = false,
  resetSignal = 0,
}) {
  const [fontSize, setFontSize] = useState(16);
  const [activeColor, setActiveColor] = useState('#1f2937');
  const [colorMenuOpen, setColorMenuOpen] = useState(false);
  const [linkPopoverOpen, setLinkPopoverOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const colorRef = useRef(null);

  const editor = useEditor({
    extensions: [
      StarterKit,
      FontSizeTextStyle,
      Color,
      Link.configure({
        openOnClick: false,
        autolink: true,
        HTMLAttributes: {
          rel: 'noopener noreferrer',
          target: '_blank',
        },
      }),
      Placeholder.configure({
        placeholder: 'Enter notes here...',
      }),
    ],
    editorProps: {
      attributes: {
        role: 'textbox',
        'aria-multiline': 'true',
        'aria-label': 'Notes',
      },
    },
    content: valueHtml || '',
    onUpdate: ({ editor: instance }) => {
      onChange({
        html: instance.getHTML(),
        text: instance.getText(),
      });
    },
  });

  // Sync external reset or draft load
  useEffect(() => {
    if (!editor) return;
    if (resetSignal > 0) {
      editor.commands.setContent(valueHtml || '', false);
    }
  }, [resetSignal, editor, valueHtml]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (colorRef.current && !colorRef.current.contains(e.target)) {
        setColorMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!editor) {
    return (
      <div className="h-[186px] rounded-md border border-slate-300 bg-white" />
    );
  }

  const applyFontSize = (nextSize) => {
    const clamped = Math.max(12, Math.min(24, nextSize));
    setFontSize(clamped);
    editor
      .chain()
      .focus()
      .setMark('textStyle', { fontSize: String(clamped) })
      .run();
  };

  const handleSizeStep = (direction) => {
    const currentIndex = FONT_SIZES.indexOf(fontSize);
    if (currentIndex === -1) {
      applyFontSize(16);
      return;
    }
    const nextIndex = Math.max(
      0,
      Math.min(FONT_SIZES.length - 1, currentIndex + direction)
    );
    applyFontSize(FONT_SIZES[nextIndex]);
  };

  const handleApplyLink = (e) => {
    e.preventDefault();
    const trimmed = linkUrl.trim();
    if (!trimmed) {
      editor.chain().focus().unsetLink().run();
      setLinkPopoverOpen(false);
      return;
    }
    const normalized = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
    editor
      .chain()
      .focus()
      .extendMarkRange('link')
      .setLink({ href: normalized })
      .run();
    setLinkUrl('');
    setLinkPopoverOpen(false);
  };

  const toolbarBtnClass = (active = false) =>
    `inline-flex h-7 w-7 items-center justify-center rounded text-sm transition focus:outline-none focus:ring-2 focus:ring-blue-500/30 ${
      active
        ? 'bg-blue-50 text-blue-600'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  return (
    <div
      className={`overflow-hidden rounded-md border bg-white transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 ${
        hasError ? 'border-red-400' : 'border-slate-300'
      }`}
    >
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-2.5 py-1.5">
        {/* Left formatting actions */}
        <div className="flex flex-wrap items-center gap-0.5">
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleBold().run()}
            className={`${toolbarBtnClass(editor.isActive('bold'))} font-bold`}
            aria-label="Bold"
            aria-pressed={editor.isActive('bold')}
            title="Bold"
          >
            B
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleItalic().run()}
            className={`${toolbarBtnClass(editor.isActive('italic'))} font-serif italic`}
            aria-label="Italic"
            aria-pressed={editor.isActive('italic')}
            title="Italic"
          >
            I
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            className={toolbarBtnClass(editor.isActive('bulletList'))}
            aria-label="Bullet list"
            aria-pressed={editor.isActive('bulletList')}
            title="Bullet list"
          >
            <List className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            className={toolbarBtnClass(editor.isActive('orderedList'))}
            aria-label="Numbered list"
            aria-pressed={editor.isActive('orderedList')}
            title="Numbered list"
          >
            <ListOrdered className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => {
              const prev = editor.getAttributes('link').href || '';
              setLinkUrl(prev);
              setLinkPopoverOpen((open) => !open);
            }}
            className={toolbarBtnClass(editor.isActive('link'))}
            aria-label="Insert link"
            aria-pressed={editor.isActive('link')}
            title="Insert link"
          >
            <Link2 className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().undo().run()}
            disabled={!editor.can().undo()}
            className={`${toolbarBtnClass()} disabled:opacity-35`}
            aria-label="Undo"
            title="Undo"
          >
            <Undo2 className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().redo().run()}
            disabled={!editor.can().redo()}
            className={`${toolbarBtnClass()} disabled:opacity-35`}
            aria-label="Redo"
            title="Redo"
          >
            <Redo2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Right font size & color controls */}
        <div className="flex items-center gap-1">
          <div className="inline-flex items-center overflow-hidden rounded border border-slate-200 bg-white">
            <button
              type="button"
              onClick={() => handleSizeStep(-1)}
              className="px-2 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
              aria-label="Decrease font size"
              title="Decrease font size"
            >
              A−
            </button>
            <select
              aria-label="Font size"
              value={fontSize}
              onChange={(e) => applyFontSize(Number(e.target.value))}
              className="border-x border-slate-200 bg-white px-1.5 py-1 text-xs text-slate-700 focus:outline-none"
            >
              {FONT_SIZES.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => handleSizeStep(1)}
              className="px-2 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
              aria-label="Increase font size"
              title="Increase font size"
            >
              A+
            </button>
          </div>

          <div ref={colorRef} className="relative">
            <button
              type="button"
              onClick={() => setColorMenuOpen((prev) => !prev)}
              aria-label="Text color"
              aria-expanded={colorMenuOpen}
              className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <span
                className="leading-none underline decoration-2 underline-offset-2"
                style={{ textDecorationColor: activeColor }}
              >
                A
              </span>
              <ChevronDown
                className="h-3 w-3 text-slate-400"
                aria-hidden="true"
              />
            </button>

            {colorMenuOpen && (
              <div className="absolute right-0 top-full z-20 mt-1 w-40 rounded-lg border border-slate-200 bg-white p-2 shadow-lg">
                <p className="mb-1.5 text-[11px] font-medium text-slate-500">
                  Text color
                </p>
                <div className="grid grid-cols-4 gap-1.5">
                  {TEXT_COLORS.map((color) => (
                    <button
                      key={color.value}
                      type="button"
                      title={color.label}
                      aria-label={color.label}
                      onClick={() => {
                        setActiveColor(color.value);
                        editor.chain().focus().setColor(color.value).run();
                        setColorMenuOpen(false);
                      }}
                      className={`h-6 w-6 rounded border transition hover:scale-110 ${
                        activeColor === color.value
                          ? 'ring-2 ring-blue-500 ring-offset-1'
                          : 'border-slate-200'
                      }`}
                      style={{ backgroundColor: color.value }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Inline Insert Link Bar */}
      {linkPopoverOpen && (
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2">
          <input
            type="url"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            placeholder="https://example.com"
            className="min-w-[180px] flex-1 rounded border border-slate-300 bg-white px-2.5 py-1 text-xs text-slate-800 focus:border-blue-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={handleApplyLink}
            className="rounded bg-blue-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-blue-700"
          >
            Apply
          </button>
          <button
            type="button"
            onClick={() => setLinkPopoverOpen(false)}
            className="rounded border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-600 hover:bg-slate-100"
          >
            Cancel
          </button>
        </div>
      )}

      {/* Editor Area */}
      <div className="tiptap-editor bg-white">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
