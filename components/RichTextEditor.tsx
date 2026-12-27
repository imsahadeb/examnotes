"use client";

import { useEffect, useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import LinkExtension from "@tiptap/extension-link";
import ImageExtension from "@tiptap/extension-image";
import { Table, TableCell, TableHeader, TableRow } from "@tiptap/extension-table";
import Underline from "@tiptap/extension-underline";
import {
  Bold,
  Code2,
  Heading2,
  Heading3,
  Image as ImageIcon,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  Minus,
  Pilcrow,
  Quote,
  Redo2,
  RemoveFormatting,
  Strikethrough,
  Table as TableIcon,
  Underline as UnderlineIcon,
  Undo2,
  Unlink,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ToolbarBtnProps {
  active?: boolean;
  disabled?: boolean;
  title: string;
  onClick: () => void;
  children: React.ReactNode;
}

function ToolbarBtn({
  active,
  disabled,
  title,
  onClick,
  children,
}: ToolbarBtnProps) {
  return (
    <button
      type="button"
      title={title}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "flex h-8 w-8 items-center justify-center rounded-md text-[#374151] transition",
        active
          ? "bg-[#e8f0ff] text-[#487fff]"
          : "hover:bg-[#f3f4f6] hover:text-[#111827]",
        disabled && "opacity-35 cursor-not-allowed"
      )}
    >
      {children}
    </button>
  );
}

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  minHeightClass?: string;
}

export function RichTextEditor({
  value,
  onChange,
  placeholder = "Start writing content...",
  minHeightClass = "min-h-[340px]",
}: RichTextEditorProps) {
  const [sourceMode, setSourceMode] = useState(false);
  const [linkPopoverOpen, setLinkPopoverOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const [imagePopoverOpen, setImagePopoverOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [imageAlt, setImageAlt] = useState("");

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3, 4] },
      }),
      Underline,
      LinkExtension.configure({
        openOnClick: false,
        HTMLAttributes: {
          rel: "noopener noreferrer",
        },
      }),
      ImageExtension.configure({
        HTMLAttributes: {
          class: "rounded border border-gray-200 my-4 max-w-full h-auto",
        },
      }),
      Table.configure({
        resizable: false,
      }),
      TableRow,
      TableHeader,
      TableCell,
    ],
    content: value || "",
    editorProps: {
      attributes: {
        class: cn(
          "rich-prose focus:outline-none px-5 py-4 text-[15.5px] leading-[1.75] text-[#111827]",
          minHeightClass
        ),
        "data-placeholder": placeholder,
      },
    },
    onUpdate: ({ editor: ed }) => {
      onChange(ed.getHTML());
    },
  });

  // Sync external value changes only when switching into another article/page
  useEffect(() => {
    if (!editor) return;
    if (sourceMode) return;
    const current = editor.getHTML();
    if (value !== current && (value || "") !== current) {
      editor.commands.setContent(value || "", { emitUpdate: false });
    }
  }, [value, editor, sourceMode]);

  const plainWordCount = (value || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  function applyLink(e: React.FormEvent) {
    e.preventDefault();
    if (!editor) return;
    const trimmed = linkUrl.trim();
    if (!trimmed) {
      editor.chain().focus().unsetLink().run();
    } else {
      const normalized =
        trimmed.startsWith("http://") ||
        trimmed.startsWith("https://") ||
        trimmed.startsWith("/") ||
        trimmed.startsWith("mailto:")
          ? trimmed
          : `https://${trimmed}`;
      editor.chain().focus().extendMarkRange("link").setLink({ href: normalized }).run();
    }
    setLinkUrl("");
    setLinkPopoverOpen(false);
  }

  function applyImage(e: React.FormEvent) {
    e.preventDefault();
    if (!editor) return;
    const trimmed = imageUrl.trim();
    if (trimmed) {
      editor.chain().focus().setImage({ src: trimmed, alt: imageAlt.trim() }).run();
    }
    setImageUrl("");
    setImageAlt("");
    setImagePopoverOpen(false);
  }

  function toggleSourceMode() {
    if (!editor) return;
    if (sourceMode) {
      editor.commands.setContent(value || "", { emitUpdate: false });
      setSourceMode(false);
    } else {
      onChange(editor.getHTML());
      setSourceMode(true);
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[#d1d5db] bg-white focus-within:border-[#487fff] focus-within:ring-2 focus-within:ring-[#487fff]/15">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-0.5 border-b border-[#ebeef3] bg-[#f8fafc] px-2.5 py-2">
        <ToolbarBtn
          title="Paragraph"
          disabled={sourceMode || !editor}
          active={!sourceMode && editor?.isActive("paragraph")}
          onClick={() => editor?.chain().focus().setParagraph().run()}
        >
          <Pilcrow className="h-4 w-4" />
        </ToolbarBtn>
        <ToolbarBtn
          title="Heading 2"
          disabled={sourceMode || !editor}
          active={!sourceMode && editor?.isActive("heading", { level: 2 })}
          onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}
        >
          <Heading2 className="h-4 w-4" />
        </ToolbarBtn>
        <ToolbarBtn
          title="Heading 3"
          disabled={sourceMode || !editor}
          active={!sourceMode && editor?.isActive("heading", { level: 3 })}
          onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()}
        >
          <Heading3 className="h-4 w-4" />
        </ToolbarBtn>

        <span className="mx-1 h-5 w-px bg-[#e5e7eb]" />

        <ToolbarBtn
          title="Bold"
          disabled={sourceMode || !editor}
          active={!sourceMode && editor?.isActive("bold")}
          onClick={() => editor?.chain().focus().toggleBold().run()}
        >
          <Bold className="h-4 w-4" />
        </ToolbarBtn>
        <ToolbarBtn
          title="Italic"
          disabled={sourceMode || !editor}
          active={!sourceMode && editor?.isActive("italic")}
          onClick={() => editor?.chain().focus().toggleItalic().run()}
        >
          <Italic className="h-4 w-4" />
        </ToolbarBtn>
        <ToolbarBtn
          title="Underline"
          disabled={sourceMode || !editor}
          active={!sourceMode && editor?.isActive("underline")}
          onClick={() => editor?.chain().focus().toggleUnderline().run()}
        >
          <UnderlineIcon className="h-4 w-4" />
        </ToolbarBtn>
        <ToolbarBtn
          title="Strikethrough"
          disabled={sourceMode || !editor}
          active={!sourceMode && editor?.isActive("strike")}
          onClick={() => editor?.chain().focus().toggleStrike().run()}
        >
          <Strikethrough className="h-4 w-4" />
        </ToolbarBtn>

        <span className="mx-1 h-5 w-px bg-[#e5e7eb]" />

        <ToolbarBtn
          title="Bullet List"
          disabled={sourceMode || !editor}
          active={!sourceMode && editor?.isActive("bulletList")}
          onClick={() => editor?.chain().focus().toggleBulletList().run()}
        >
          <List className="h-4 w-4" />
        </ToolbarBtn>
        <ToolbarBtn
          title="Numbered List"
          disabled={sourceMode || !editor}
          active={!sourceMode && editor?.isActive("orderedList")}
          onClick={() => editor?.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered className="h-4 w-4" />
        </ToolbarBtn>
        <ToolbarBtn
          title="Quote Block"
          disabled={sourceMode || !editor}
          active={!sourceMode && editor?.isActive("blockquote")}
          onClick={() => editor?.chain().focus().toggleBlockquote().run()}
        >
          <Quote className="h-4 w-4" />
        </ToolbarBtn>
        <ToolbarBtn
          title="Horizontal Divider"
          disabled={sourceMode || !editor}
          onClick={() => editor?.chain().focus().setHorizontalRule().run()}
        >
          <Minus className="h-4 w-4" />
        </ToolbarBtn>
        <ToolbarBtn
          title="Insert 3×3 Table"
          disabled={sourceMode || !editor}
          active={!sourceMode && editor?.isActive("table")}
          onClick={() =>
            editor
              ?.chain()
              .focus()
              .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
              .run()
          }
        >
          <TableIcon className="h-4 w-4" />
        </ToolbarBtn>

        <span className="mx-1 h-5 w-px bg-[#e5e7eb]" />

        <ToolbarBtn
          title="Insert / Edit Link"
          disabled={sourceMode || !editor}
          active={!sourceMode && (editor?.isActive("link") || linkPopoverOpen)}
          onClick={() => {
            setImagePopoverOpen(false);
            if (editor?.isActive("link")) {
              setLinkUrl((editor.getAttributes("link").href as string) || "");
            } else {
              setLinkUrl("");
            }
            setLinkPopoverOpen((o) => !o);
          }}
        >
          <LinkIcon className="h-4 w-4" />
        </ToolbarBtn>
        {editor?.isActive("link") && !sourceMode && (
          <ToolbarBtn
            title="Remove Link"
            onClick={() => editor?.chain().focus().unsetLink().run()}
          >
            <Unlink className="h-4 w-4" />
          </ToolbarBtn>
        )}
        <ToolbarBtn
          title="Insert Image URL"
          disabled={sourceMode || !editor}
          active={imagePopoverOpen}
          onClick={() => {
            setLinkPopoverOpen(false);
            setImagePopoverOpen((o) => !o);
          }}
        >
          <ImageIcon className="h-4 w-4" />
        </ToolbarBtn>

        <span className="mx-1 h-5 w-px bg-[#e5e7eb]" />

        <ToolbarBtn
          title="Undo"
          disabled={sourceMode || !editor?.can().undo()}
          onClick={() => editor?.chain().focus().undo().run()}
        >
          <Undo2 className="h-4 w-4" />
        </ToolbarBtn>
        <ToolbarBtn
          title="Redo"
          disabled={sourceMode || !editor?.can().redo()}
          onClick={() => editor?.chain().focus().redo().run()}
        >
          <Redo2 className="h-4 w-4" />
        </ToolbarBtn>
        <ToolbarBtn
          title="Clear Formatting"
          disabled={sourceMode || !editor}
          onClick={() => editor?.chain().focus().unsetAllMarks().clearNodes().run()}
        >
          <RemoveFormatting className="h-4 w-4" />
        </ToolbarBtn>

        <div className="ml-auto flex items-center gap-2">
          <span className="text-[12px] font-medium text-[#6b7280] tabular-nums">
            {plainWordCount} words
          </span>
          <button
            type="button"
            onClick={toggleSourceMode}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[12px] font-medium transition",
              sourceMode
                ? "border-[#487fff] bg-[#e8f0ff] text-[#487fff]"
                : "border-[#d1d5db] bg-white text-[#4b5563] hover:bg-[#f3f4f6]"
            )}
          >
            <Code2 className="h-3.5 w-3.5" />
            {sourceMode ? "Visual" : "HTML"}
          </button>
        </div>
      </div>

      {/* Inline Link Popover */}
      {linkPopoverOpen && !sourceMode && (
        <form
          onSubmit={applyLink}
          className="flex flex-wrap items-center gap-2 border-b border-[#dbe4ff] bg-[#f0f5ff] px-3 py-2"
        >
          <input
            type="text"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            placeholder="https://example.com or /articles/slug"
            className="flex-1 min-w-[200px] rounded-md border border-[#bfdbfe] bg-white px-3 py-1.5 text-[13.5px] text-[#111827] focus:border-[#487fff] focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-md bg-[#487fff] px-3 py-1.5 text-[13px] font-medium text-white hover:bg-[#376ee8]"
          >
            Apply Link
          </button>
          <button
            type="button"
            onClick={() => setLinkPopoverOpen(false)}
            className="rounded-md px-2.5 py-1.5 text-[13px] font-medium text-[#6b7280] hover:text-[#111827]"
          >
            Cancel
          </button>
        </form>
      )}

      {/* Inline Image Popover */}
      {imagePopoverOpen && !sourceMode && (
        <form
          onSubmit={applyImage}
          className="flex flex-wrap items-center gap-2 border-b border-[#dbe4ff] bg-[#f0f5ff] px-3 py-2"
        >
          <input
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="https://... image URL"
            required
            className="flex-1 min-w-[200px] rounded-md border border-[#bfdbfe] bg-white px-3 py-1.5 text-[13.5px] text-[#111827] focus:border-[#487fff] focus:outline-none"
          />
          <input
            type="text"
            value={imageAlt}
            onChange={(e) => setImageAlt(e.target.value)}
            placeholder="Alt description"
            className="w-48 rounded-md border border-[#bfdbfe] bg-white px-3 py-1.5 text-[13.5px] text-[#111827] focus:border-[#487fff] focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-md bg-[#487fff] px-3 py-1.5 text-[13px] font-medium text-white hover:bg-[#376ee8]"
          >
            Insert Image
          </button>
          <button
            type="button"
            onClick={() => setImagePopoverOpen(false)}
            className="rounded-md px-2.5 py-1.5 text-[13px] font-medium text-[#6b7280] hover:text-[#111827]"
          >
            Cancel
          </button>
        </form>
      )}

      {/* Editor Surface */}
      {sourceMode ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            "w-full resize-y bg-[#0f172a] p-4 font-mono text-[13.5px] leading-relaxed text-[#e2e8f0] focus:outline-none",
            minHeightClass
          )}
          spellCheck={false}
        />
      ) : (
        <EditorContent editor={editor} />
      )}
    </div>
  );
}
