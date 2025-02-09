import React, { useState } from 'react';
import { Comment } from '../types';
import { MessageSquare, Edit2, Save, X } from 'lucide-react';

interface CommentSectionProps {
  comments: Comment[];
  onAddComment: (text: string) => void;
  onEditComment: (commentId: string, newText: string) => void;
}

export function CommentSection({ comments, onAddComment, onEditComment }: CommentSectionProps) {
  const [newComment, setNewComment] = useState('');
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');

  const handleSubmitNewComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
      onAddComment(newComment);
      setNewComment('');
    }
  };

  const handleStartEdit = (comment: Comment) => {
    setEditingCommentId(comment.id);
    setEditText(comment.text);
  };

  const handleSaveEdit = (commentId: string) => {
    if (editText.trim()) {
      onEditComment(commentId, editText);
      setEditingCommentId(null);
      setEditText('');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center mb-4">
        <MessageSquare className="w-5 h-5 text-gray-500 mr-2" />
        <h3 className="text-lg font-medium">Comments</h3>
      </div>

      <form onSubmit={handleSubmitNewComment} className="mb-4">
        <div className="space-y-2">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Add a comment..."
            rows={4}
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 resize-y min-h-[100px]"
          />
          <button
            type="submit"
            className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Add Comment
          </button>
        </div>
      </form>

      <div className="space-y-3">
        {comments.map((comment) => (
          <div
            key={comment.id}
            className="bg-gray-50 rounded-lg p-4 space-y-2"
          >
            {editingCommentId === comment.id ? (
              <div className="space-y-2">
                <textarea
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  rows={4}
                  className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 resize-y min-h-[100px]"
                />
                <div className="flex justify-end space-x-2">
                  <button
                    onClick={() => handleSaveEdit(comment.id)}
                    className="flex items-center px-3 py-1 bg-green-600 text-white rounded-md hover:bg-green-700"
                    title="Save"
                  >
                    <Save className="w-4 h-4 mr-1" />
                    Save
                  </button>
                  <button
                    onClick={() => setEditingCommentId(null)}
                    className="flex items-center px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700"
                    title="Cancel"
                  >
                    <X className="w-4 h-4 mr-1" />
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-start">
                  <p className="text-gray-700 whitespace-pre-wrap">{comment.text}</p>
                  <button
                    onClick={() => handleStartEdit(comment)}
                    className="p-1 text-gray-400 hover:text-gray-600"
                    title="Edit comment"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="text-xs text-gray-500">
                  {new Date(comment.createdAt).toLocaleString()}
                  {comment.updatedAt !== comment.createdAt && 
                    ` (edited ${new Date(comment.updatedAt).toLocaleString()})`}
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}