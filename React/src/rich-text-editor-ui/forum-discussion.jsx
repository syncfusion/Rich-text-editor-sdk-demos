import * as React from 'react';
import './forum-discussion.css';
import { RichTextEditorUIComponent } from '@syncfusion/ej2-react-richtexteditor-ui';
import { ListViewComponent } from '@syncfusion/ej2-react-lists';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { SampleBase } from '../common/sample-base';
export class ForumDiscussion extends SampleBase {
    rteObj = null;
    listViewObj = null;
    userAvatar = 'src/rich-text-editor-ui/images/1.png';
    userName = 'Selma Rose';
    comments = [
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
    ];
    commentTemplate = (data) => (<div className="comment-item">
            <img className="comment-avatar" src={data.author === this.userName ? this.userAvatar : data.avatar} alt={data.author}/>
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
    stripHtml(html) {
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = html;
        return (tempDiv.textContent || tempDiv.innerText || '').trim();
    }
    clearEditor = () => {
        if (this.rteObj) {
            this.rteObj.value = '';
            this.rteObj.refresh();
        }
    };
    onPostClick = () => {
        if (!this.rteObj) {
            return;
        }
        const content = this.rteObj.getHtml() || '';
        if (!this.stripHtml(content)) {
            return;
        }
        const now = new Date();
        const newComment = {
            id: now.getTime(),
            author: this.userName,
            avatar: this.userAvatar,
            content: content,
            dateLabel: now.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
            timeLabel: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
        };
        this.comments = [newComment, ...this.comments];
        if (this.listViewObj) {
            this.listViewObj.dataSource = this.comments;
        }
        this.clearEditor();
    };
    onDiscardClick = () => {
        this.clearEditor();
    };
    onCommentsClick = (e) => {
        const target = e.target.closest('.action-btn');
        if (!target) {
            return;
        }
        const item = target.closest('.e-list-item');
        if (!item) {
            return;
        }
        const id = Number(item.getAttribute('data-uid'));
        const comment = this.comments.find((c) => c.id === id);
        if (!comment) {
            return;
        }
        if (target.classList.contains('copy-btn')) {
            if (navigator && navigator.clipboard) {
                navigator.clipboard.writeText(this.stripHtml(comment.content));
            }
        }
        else if (target.classList.contains('delete-btn')) {
            this.comments = this.comments.filter((c) => c.id !== id);
            if (this.listViewObj) {
                this.listViewObj.dataSource = this.comments;
            }
        }
    };
    render() {
        return (<div className="control-pane">
                <div className="control-section">
                    <div className="sample-container">
                        <div className="forum-section">
                            <div className="forum-header">
                                <span className="forum-icon">&#128172;</span>
                                <span className="forum-title">Discussion</span>
                            </div>

                            <div className="forum-rte-container">
                                <img id="userAvatar" className="comment-avatar" src={this.userAvatar} alt={this.userName}></img>
                                <div className="forum-rte-input">
                                    <RichTextEditorUIComponent ref={(scope) => { this.rteObj = scope; }} placeholder="Write your comment..." toolbarSettings={{
                items: [
                    'Bold', 'Italic', 'Underline', '|',
                    'Formats', 'BulletFormatList', 'NumberFormatList', '|',
                    'Link', 'Undo', 'Redo'
                ]
            }}/>
                                    <div className="forum-button-group">
                                        <ButtonComponent id="updateBtn" cssClass="e-primary" onClick={this.onPostClick}>
                                            Post
                                        </ButtonComponent>
                                        <ButtonComponent id="discardBtn" cssClass="e-outline" onClick={this.onDiscardClick}>
                                            Discard
                                        </ButtonComponent>
                                    </div>
                                </div>
                            </div>

                            <div className="comments-container">
                                <label className="comments-title">Comments</label>
                                <ListViewComponent id="commentsList" ref={(scope) => { this.listViewObj = scope; }} dataSource={this.comments} template={this.commentTemplate} onClick={this.onCommentsClick}/>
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
    }
}
