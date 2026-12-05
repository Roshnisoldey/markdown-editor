"use client";

import {
  Bold,
  Italic,
  Heading1,
  Heading2,
  Link,
  Image,
  List,
  ListOrdered,
  Quote,
  Code,
  Table,
} from "lucide-react";

const toolbarItems = [
  { icon: Bold, label: "Bold" },
  { icon: Italic, label: "Italic" },
  { icon: Heading1, label: "Heading 1" },
  { icon: Heading2, label: "Heading 2" },
  { icon: Link, label: "Link" },
  { icon: Image, label: "Image" },
  { icon: List, label: "Bullet list" },
  { icon: ListOrdered, label: "Numbered list" },
  { icon: Quote, label: "Quote" },
  { icon: Code, label: "Code" },
  { icon: Table, label: "Table" },
];

export default function EditorToolbar() {
  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-gray-200 bg-gray-50 p-3">
      {toolbarItems.map((item, index) => {
        const Icon = item.icon;

        return (
          <button
            key={index}
            type="button"
            title={item.label}
            className="rounded-md p-2 text-gray-600 transition hover:bg-gray-200 hover:text-black"
          >
            <Icon size={18} />
          </button>
        );
      })}
    </div>
  );
}