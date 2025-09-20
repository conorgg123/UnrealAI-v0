import React, { useEffect, useRef } from 'react';
import * as Y from 'yjs';
import { WebsocketProvider } from 'y-websocket';
import Quill from 'quill';
import 'quill/dist/quill.snow.css';
import QuillBinding from 'y-quill';  // Assume y-quill is installed or use yjs/quill binding

interface CollaborationEditorProps {
  roomId: string;
}

export const CollaborationEditor: React.FC<CollaborationEditorProps> = ({ roomId }) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const ydocRef = useRef<Y.Doc>();
  const ytextRef = useRef<Y.Text>();
  const providerRef = useRef<WebsocketProvider>();
  const quillRef = useRef<Quill>();

  useEffect(() => {
    if (!editorRef.current) return;

    // Create Yjs document
    const ydoc = new Y.Doc();
    ydocRef.current = ydoc;
    const ytext = ydoc.getText('content');
    ytextRef.current = ytext;

    // Yjs WebSocket provider for real-time sync
    const provider = new WebsocketProvider('ws://localhost:1234', roomId, ydoc);
    providerRef.current = provider;

    // Initialize Quill editor
    const quill = new Quill(editorRef.current, {
      theme: 'snow',
      modules: {
        toolbar: [
          ['bold', 'italic', 'underline'],
          ['link', 'image'],
          [{ 'list': 'ordered'}, { 'list': 'bullet' }],
          [{ 'header': [1, 2, 3, false] }]
        ]
      }
    });
    quillRef.current = quill;

    // Bind Yjs to Quill for CRDT
    const binding = new QuillBinding(ytext, quill, provider.awareness);

    // Awareness for user cursors (optional)
    provider.awareness.setLocalStateField('user', {
      name: 'User',
      color: '#ff0000'
    });

    // Cleanup
    return () => {
      provider.destroy();
      ydoc.destroy();
      binding.destroy();
    };
  }, [roomId]);

  return (
    <div className="border rounded-lg shadow-lg">
      <div className="p-2 bg-gray-100 text-sm font-medium text-gray-700">
        Collaborative Editor - Room: {roomId}
      </div>
      <div ref={editorRef} className="h-96" />
    </div>
  );
};