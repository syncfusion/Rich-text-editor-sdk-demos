import * as React from 'react';
import './forum-discussion.css';
import { RichTextEditorUIComponent } from '@syncfusion/ej2-react-richtexteditor-ui';
import { ListViewComponent } from '@syncfusion/ej2-react-lists';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { updateSampleSection } from '../common/sample-base';
const ForumDiscussion = () => {
    React.useEffect(() => {
        updateSampleSection();
    }, []);
    const rteRef = React.useRef(null);
    const listViewRef = React.useRef(null);
    const userAvatar = 'src/rich-text-editor-ui/images/1.png';
    const userName = 'Selma Rose';
    const [comments, setComments] = React.useState([
        {
            id: 1,
            author: 'Jane Smith',
            avatar: 'src/rich-text-editor-ui/images/2.png',
            content: 'Has anyone tried the new <b>rich text editor</b>? I love how clean the toolbar looks now.',
            dateLabel: 'Sep 3, 2026',
            timeLabel: '02:10 PM'
        },
        {
            id: 2,
            author: 'Mark Johnson',
            avatar: 'src/rich-text-editor-ui/images/3.png',
            content: 'I am also enjoying the updated UI. The <i>inline editing</i> experience feels really smooth!',
            dateLabel: 'Sep 3, 2026',
            timeLabel: '10:24 AM'
        }
    ]);
    const stripHtml = (html) => {
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = html;
        return (tempDiv.textContent || tempDiv.innerText || '').trim();
    };
    const clearEditor = () => {
        if (rteRef.current) {
            rteRef.current.value = '';
            rteRef.current.refresh();
        }
    };
    const commentTemplate = (data) => (<div className="comment-item">
            <img className="comment-avatar" src={data.author === userName ? userAvatar : data.avatar} alt={data.author}/>
            <div className="comment-body">
                <div className="comment-actions">
                    <button className="e-btn e-icons e-copy e-icon-btn e-flat e-small action-btn copy-btn" title="Copy"></button>
                    <button className="e-btn e-icons e-trash e-icon-btn e-flat e-small action-btn delete-btn" title="Delete"></button>
                </div>
                <div className="comment-header">
                    <span className="comment-author">{data.author}</span>
                    <span className="comment-time">commented on {data.dateLabel} at {data.timeLabel}</span>
                </div>
                <div className="comment-text" dangerouslySetInnerHTML={{ __html: data.content }}></div>
            </div>
        </div>);
    const onPostClick = () => {
        if (!rteRef.current) {
            return;
        }
        const content = rteRef.current.getHtml() || '';
        if (!stripHtml(content)) {
            return;
        }
        const now = new Date();
        const newComment = {
            id: now.getTime(),
            author: userName,
            avatar: userAvatar,
            content,
            dateLabel: now.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
            timeLabel: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
        };
        setComments((prev) => [newComment, ...prev]);
        clearEditor();
    };
    const onDiscardClick = () => {
        clearEditor();
    };
    const onCommentsClick = (e) => {
        const target = e.target.closest('.action-btn');
        if (!target) {
            return;
        }
        const item = target.closest('.e-list-item');
        if (!item) {
            return;
        }
        const id = Number(item.getAttribute('data-uid'));
        const comment = comments.find((c) => c.id === id);
        if (!comment) {
            return;
        }
        if (target.classList.contains('copy-btn')) {
            if (navigator && navigator.clipboard) {
                navigator.clipboard.writeText(stripHtml(comment.content));
            }
        }
        else if (target.classList.contains('delete-btn')) {
            setComments((prev) => prev.filter((c) => c.id !== id));
        }
    };
    return (<div className="control-pane">
            <div className="control-section">
                <div className="sample-container">
                    <div className="forum-section">
                        <div className="forum-header">
                            <span className="forum-icon">&#128172;</span>
                            <span className="forum-title">Discussion</span>
                        </div>

                        <div className="forum-rte-container">
                            <img id="userAvatar" className="comment-avatar" src={userAvatar} alt={userName}></img>
                            <div className="forum-rte-input">
                                <RichTextEditorUIComponent ref={rteRef} placeholder="Write your comment..." toolbarSettings={{
            items: [
                'Bold', 'Italic', 'Underline', '|',
                'Formats', 'BulletFormatList', 'NumberFormatList', '|',
                'Link', 'Undo', 'Redo'
            ]
        }}/>
                                <div className="forum-button-group">
                                    <ButtonComponent id="updateBtn" cssClass="e-primary" onClick={onPostClick}>
                                        Post
                                    </ButtonComponent>
                                    <ButtonComponent id="discardBtn" cssClass="e-outline" onClick={onDiscardClick}>
                                        Discard
                                    </ButtonComponent>
                                </div>
                            </div>
                        </div>

                        <div className="comments-container">
                            <label className="comments-title">Comments</label>
                            <ListViewComponent id="commentsList" ref={listViewRef} dataSource={comments} template={commentTemplate} onClick={onCommentsClick}/>
                        </div>
                    </div>
                </div>
            </div>

            <div id="action-description">
                <p>This sample demonstrates a forum discussion component with Rich Text Editor UI and ListView for displaying and managing comments.</p>
            </div>
            <div id="description">
                <p>The Rich Text Editor UI is integrated with Syncfusion ListView component to create a forum discussion interface. Users can write formatted comments using the RTE, then submit them to display in the ListView. Each comment item shows the author's avatar, name, timestamp, and provides copy and delete action buttons.</p>
            </div>
        </div>);
};
export default ForumDiscussion;
