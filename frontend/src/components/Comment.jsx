import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Avatar from './Avatar';
import Button from './Button';
import { formatDate } from '../utils/helpers';

/**
 * Reusable Comment component for displaying user comments
 * @param {Object} comment - Comment data object
 * @param {function} onReply - Function to call when replying to comment
 * @param {function} onEdit - Function to call when editing comment
 * @param {function} onDelete - Function to call when deleting comment
 * @param {function} onLike - Function to call when liking comment
 * @param {boolean} isReply - Whether this comment is a reply to another comment
 * @param {boolean} canEdit - Whether current user can edit this comment
 * @param {boolean} canDelete - Whether current user can delete this comment
 * @param {string} className - Additional CSS classes
 */
const Comment = ({
  comment,
  onReply,
  onEdit,
  onDelete,
  onLike,
  isReply = false,
  canEdit = false,
  canDelete = false,
  className = '',
  ...props
}) => {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(comment?.content || '');
  
  // Handle reply button click
  const handleReplyClick = () => {
    setShowReplyForm(!showReplyForm);
  };
  
  // Handle edit button click
  const handleEditClick = () => {
    setIsEditing(true);
    setEditText(comment?.content || '');
  };
  
  // Handle save edit
  const handleSaveEdit = () => {
    if (onEdit && editText.trim()) {
      onEdit(comment.id, editText);
      setIsEditing(false);
    }
  };
  
  // Handle cancel edit
  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditText(comment?.content || '');
  };
  
  // Handle delete confirmation
  const handleDeleteClick = () => {
    if (window.confirm('Are you sure you want to delete this comment?')) {
      onDelete && onDelete(comment.id);
    }
  };
  
  // Handle like click
  const handleLikeClick = () => {
    onLike && onLike(comment.id);
  };
  
  // Handle reply submit
  const handleReplySubmit = (replyText) => {
    if (onReply && replyText.trim()) {
      onReply(comment.id, replyText);
      setShowReplyForm(false);
    }
  };

  if (!comment) return null;

  return (
    <div 
      className={`comment ${isReply ? 'comment-reply' : ''} ${className}`}
      {...props}
    >
      <div className="comment-avatar">
        <Avatar 
          src={comment.author?.avatar} 
          username={comment.author?.username || 'Anonymous'} 
          size="md"
        />
      </div>
      
      <div className="comment-content">
        <div className="comment-header">
          <Link to={`/user/${comment.author?.id}`} className="comment-author">
            {comment.author?.name || comment.author?.username || 'Anonymous'}
          </Link>
          
          <span className="comment-date">
            {formatDate(comment.createdAt)}
            {comment.isEdited && <span className="comment-edited">(edited)</span>}
          </span>
        </div>
        
        {isEditing ? (
          <div className="comment-edit-form">
            <textarea
              className="form-textarea"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              rows={3}
            />
            <div className="comment-actions">
              <Button 
                variant="primary" 
                size="sm" 
                onClick={handleSaveEdit}
                disabled={!editText.trim()}
              >
                Save
              </Button>
              <Button 
                variant="text" 
                size="sm" 
                onClick={handleCancelEdit}
              >
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <div className="comment-body">
            {comment.content}
          </div>
        )}
        
        <div className="comment-footer">
          <div className="comment-actions">
            {onLike && (
              <button 
                className={`comment-action ${comment.isLiked ? 'active' : ''}`}
                onClick={handleLikeClick}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill={comment.isLiked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>
                </svg>
                <span>{comment.likes || 0}</span>
              </button>
            )}
            
            {onReply && (
              <button 
                className="comment-action"
                onClick={handleReplyClick}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 10 20 15 15 20"></polyline>
                  <path d="M4 4v7a4 4 0 0 0 4 4h12"></path>
                </svg>
                <span>Reply</span>
              </button>
            )}
            
            {canEdit && (
              <button 
                className="comment-action"
                onClick={handleEditClick}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                </svg>
                <span>Edit</span>
              </button>
            )}
            
            {canDelete && (
              <button 
                className="comment-action text-danger"
                onClick={handleDeleteClick}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
                <span>Delete</span>
              </button>
            )}
          </div>
        </div>
        
        {showReplyForm && (
          <CommentForm 
            onSubmit={handleReplySubmit}
            onCancel={() => setShowReplyForm(false)}
            placeholder="Write a reply..."
            submitLabel="Reply"
          />
        )}
        
        {comment.replies && comment.replies.length > 0 && (
          <div className="comment-replies">
            {comment.replies.map((reply) => (
              <Comment
                key={reply.id}
                comment={reply}
                onReply={onReply}
                onEdit={onEdit}
                onDelete={onDelete}
                onLike={onLike}
                isReply={true}
                canEdit={canEdit}
                canDelete={canDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Comment Form component for creating/editing comments
 */
export const CommentForm = ({
  onSubmit,
  onCancel,
  initialValue = '',
  placeholder = 'Write a comment...',
  submitLabel = 'Post',
  className = '',
  ...props
}) => {
  const [text, setText] = useState(initialValue);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() && onSubmit) {
      onSubmit(text);
      setText('');
    }
  };
  
  return (
    <form 
      className={`comment-form ${className}`}
      onSubmit={handleSubmit}
      {...props}
    >
      <textarea
        className="form-textarea"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={placeholder}
        rows={3}
        required
      />
      <div className="comment-form-actions">
        {onCancel && (
          <Button 
            type="button" 
            variant="text" 
            size="sm" 
            onClick={onCancel}
          >
            Cancel
          </Button>
        )}
        <Button 
          type="submit" 
          variant="primary" 
          size="sm"
          disabled={!text.trim()}
        >
          {submitLabel}
        </Button>
      </div>
    </form>
  );
};

export default Comment;
