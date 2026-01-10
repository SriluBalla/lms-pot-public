import React from "react";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import {
  $getSelection,
  $isRangeSelection,
  FORMAT_TEXT_COMMAND,
  UNDO_COMMAND,
  REDO_COMMAND,
} from "lexical";
import {
  INSERT_UNORDERED_LIST_COMMAND,
  INSERT_ORDERED_LIST_COMMAND,
  REMOVE_LIST_COMMAND,
} from "@lexical/list";

export const ToolbarPlugin = () => {
  const [editor] = useLexicalComposerContext();

  const applyFormat = (formatType) => {
    editor.dispatchCommand(FORMAT_TEXT_COMMAND, formatType);
  };

  const insertList = (type) => {
    if (type === "bullet") {
      editor.dispatchCommand(INSERT_UNORDERED_LIST_COMMAND);
    } else if (type === "number") {
      editor.dispatchCommand(INSERT_ORDERED_LIST_COMMAND);
    }
  };

  const removeList = () => {
    editor.dispatchCommand(REMOVE_LIST_COMMAND);
  };

  return (
    <div className="editor-toolbar" style={{ paddingBottom: "0.5rem" }}>
      <button type="button" onClick={() => applyFormat("bold")} title="Bold">
        <b>B</b>
      </button>

      <button
        type="button"
        onClick={() => applyFormat("italic")}
        title="Italic"
      >
        <em>I</em>
      </button>
      <button
        type="button"
        onClick={() => insertList("bullet")}
        title="Bullet List"
      >
        • List
      </button>

      <button
        type="button"
        onClick={() => insertList("number")}
        title="Numbered List"
      >
        1. List
      </button>

      <button type="button" onClick={removeList} title="Remove List">
        ⨯ List
      </button>
    </div>
  );
};
