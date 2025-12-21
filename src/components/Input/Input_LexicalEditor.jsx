import { CodeHighlightNode, CodeNode } from "@lexical/code";
import { $generateHtmlFromNodes, $generateNodesFromDOM } from "@lexical/html";
import { ListItemNode, ListNode } from "@lexical/list";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext"; // ✅ ADD THIS LINE
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { ListPlugin } from "@lexical/react/LexicalListPlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { HeadingNode, QuoteNode } from "@lexical/rich-text";
import "@styles/main.css";
import { $createParagraphNode, $getRoot } from "lexical";
import { useEffect, useRef, useState } from "react";
import { ToolbarPlugin } from "./LexicalToolbar";

const EditorTheme = {
  paragraph: "editor-paragraph",
};

const EditorChangeHandler = ({ onChange, setCharCount, maxLength }) => {
  const [editor] = useLexicalComposerContext();

  return (
    <OnChangePlugin
      onChange={(editorState) => {
        editorState.read(() => {
          const root = $getRoot();
          const text = root.getTextContent();
          setCharCount(text.length);

          if (!maxLength || text.length <= maxLength) {
            const htmlString = $generateHtmlFromNodes(editor, null);
            onChange(htmlString);
          }
        });
      }}
    />
  );
};

const LexicalEditor = ({
  id,
  name,
  label,
  p,
  value,
  onChange,
  maxLength,
  height,
  width,
  required = false,
  error,
}) => {
  const [charCount, setCharCount] = useState(0);
  const editorRef = useRef(null);
  const initialContentLoaded = useRef(false);

  const initialConfig = {
    namespace: name || "Editor",
    theme: EditorTheme,
    onError: (error) => console.error(error),
    editorState: null,
    nodes: [
      HeadingNode,
      ListNode,
      ListItemNode,
      QuoteNode,
      CodeNode,
      CodeHighlightNode,
    ],
  };

  const EditorInitializer = () => {
    const [editor] = useLexicalComposerContext();
    editorRef.current = editor;

    useEffect(() => {
      if (editor && value && !initialContentLoaded.current) {
        editor.update(() => {
          const parser = new DOMParser();
          const dom = parser.parseFromString(value, "text/html");
          const rawNodes = $generateNodesFromDOM(editor, dom);
          const root = $getRoot();

          // Wrap raw nodes safely
          const safeNodes = rawNodes.map((node) => {
            if (node.getType && node.getType() === "text") {
              const paragraph = $createParagraphNode();
              paragraph.append(node);
              return paragraph;
            }
            return node;
          });

          root.clear();
          root.append(...safeNodes);
          initialContentLoaded.current = true;
        });
      }
    }, [editor, value]);

    return null;
  };

  return (
    <div className="richTextEditor">
      <label htmlFor={id}>{label}</label>
      {p && (
        <pre style={{ whiteSpace: "pre-wrap", wordWrap: "break-word" }}>
          {p}
        </pre>
      )}

      <LexicalComposer initialConfig={initialConfig}>
        <EditorInitializer />
        <div className="text-editor-rich">
          <ToolbarPlugin />
          <RichTextPlugin
            contentEditable={
              <ContentEditable
                id={id}
                className="editor-input"
                style={{
                  height,
                  width: width || "100%",
                  border: error ? "1px solid red" : "1px solid #ccc",
                  borderRadius: "4px",
                  padding: "1rem",
                  backgroundColor: "#fff",
                  overflowY: "auto",
                }}
              />
            }
          />
          <HistoryPlugin />
          <ListPlugin />
          <EditorChangeHandler
            onChange={onChange}
            setCharCount={setCharCount}
            maxLength={maxLength}
          />
        </div>
      </LexicalComposer>

      <em>
        {charCount}/{maxLength} characters
      </em>
      {error && <p className="error-msg">{error}</p>}
    </div>
  );
};

export default LexicalEditor;
