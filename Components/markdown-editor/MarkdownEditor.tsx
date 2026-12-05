"use client";

import { useState } from "react";
import EditorToolbar from "./EditorToolbar";
import MarkdownPreview from "./MarkdownPreview";

export default function MarkdownEditor() {
  const [content, setContent] = useState("");
  const [activeTab, setActiveTab] = useState<"write" | "preview">("write");

  return (
    <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-lg border border-gray-300 bg-white shadow-sm">

      {/* Header */}
      <div className="flex items-center justify-between border-b bg-gray-50 px-4 py-3">
        <h2 className="font-semibold text-gray-800">
          Markdown Editor
        </h2>

        <span className="text-xs text-gray-500">
          GitHub-style editor
        </span>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab("write")}
          className={`px-5 py-3 text-sm font-medium ${
            activeTab === "write"
              ? "border-b-2 border-orange-500 text-gray-900"
              : "text-gray-500"
          }`}
        >
          Write
        </button>

        <button
          onClick={() => setActiveTab("preview")}
          className={`px-5 py-3 text-sm font-medium ${
            activeTab === "preview"
              ? "border-b-2 border-orange-500 text-gray-900"
              : "text-gray-500"
          }`}
        >
          Preview
        </button>
      </div>

      {/* Editor Content */}
      {activeTab === "write" ? (
        <>
          <EditorToolbar />

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Leave a comment..."
            className="min-h-[350px] w-full resize-y p-4 text-sm text-gray-800 outline-none"
          />
        </>
      ) : (
        <div className="min-h-[350px]">
          <MarkdownPreview content={content} />
        </div>
      )}

      {/* Footer */}
      <div className="flex justify-between border-t bg-gray-50 px-4 py-3 text-xs text-gray-500">
        <span>Markdown is supported</span>
        <span>{content.length} characters</span>
      </div>
    </div>
  );
}