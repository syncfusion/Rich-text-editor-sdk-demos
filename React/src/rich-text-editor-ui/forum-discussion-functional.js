"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
require("./forum-discussion.css");
var ej2_react_richtexteditor_ui_1 = require("@syncfusion/ej2-react-richtexteditor-ui");
var ej2_react_lists_1 = require("@syncfusion/ej2-react-lists");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var sample_base_1 = require("../common/sample-base");
var ForumDiscussion = function () {
    React.useEffect(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var rteRef = React.useRef(null);
    var listViewRef = React.useRef(null);
    var userAvatar = 'src/rich-text-editor-ui/images/1.png';
    var userName = 'Selma Rose';
    var _a = React.useState([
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
    ]), comments = _a[0], setComments = _a[1];
    var stripHtml = function (html) {
        var tempDiv = document.createElement('div');
        tempDiv.innerHTML = html;
        return (tempDiv.textContent || tempDiv.innerText || '').trim();
    };
    var clearEditor = function () {
        if (rteRef.current) {
            rteRef.current.value = '';
            rteRef.current.refresh();
        }
    };
    var commentTemplate = function (data) { return (React.createElement("div", { className: "comment-item" },
        React.createElement("img", { className: "comment-avatar", src: data.author === userName ? userAvatar : data.avatar, alt: data.author }),
        React.createElement("div", { className: "comment-body" },
            React.createElement("div", { className: "comment-actions" },
                React.createElement("button", { className: "e-btn e-icons e-copy e-icon-btn e-flat e-small action-btn copy-btn", title: "Copy" }),
                React.createElement("button", { className: "e-btn e-icons e-trash e-icon-btn e-flat e-small action-btn delete-btn", title: "Delete" })),
            React.createElement("div", { className: "comment-header" },
                React.createElement("span", { className: "comment-author" }, data.author),
                React.createElement("span", { className: "comment-time" },
                    "commented on ",
                    data.dateLabel,
                    " at ",
                    data.timeLabel)),
            React.createElement("div", { className: "comment-text", dangerouslySetInnerHTML: { __html: data.content } })))); };
    var onPostClick = function () {
        if (!rteRef.current) {
            return;
        }
        var content = rteRef.current.getHtml() || '';
        if (!stripHtml(content)) {
            return;
        }
        var now = new Date();
        var newComment = {
            id: now.getTime(),
            author: userName,
            avatar: userAvatar,
            content: content,
            dateLabel: now.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
            timeLabel: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
        };
        setComments(function (prev) { return __spreadArray([newComment], prev, true); });
        clearEditor();
    };
    var onDiscardClick = function () {
        clearEditor();
    };
    var onCommentsClick = function (e) {
        var target = e.target.closest('.action-btn');
        if (!target) {
            return;
        }
        var item = target.closest('.e-list-item');
        if (!item) {
            return;
        }
        var id = Number(item.getAttribute('data-uid'));
        var comment = comments.find(function (c) { return c.id === id; });
        if (!comment) {
            return;
        }
        if (target.classList.contains('copy-btn')) {
            if (navigator && navigator.clipboard) {
                navigator.clipboard.writeText(stripHtml(comment.content));
            }
        }
        else if (target.classList.contains('delete-btn')) {
            setComments(function (prev) { return prev.filter(function (c) { return c.id !== id; }); });
        }
    };
    return (React.createElement("div", { className: "control-pane" },
        React.createElement("div", { className: "control-section" },
            React.createElement("div", { className: "sample-container" },
                React.createElement("div", { className: "forum-section" },
                    React.createElement("div", { className: "forum-header" },
                        React.createElement("span", { className: "forum-icon" }, "\uD83D\uDCAC"),
                        React.createElement("span", { className: "forum-title" }, "Discussion")),
                    React.createElement("div", { className: "forum-rte-container" },
                        React.createElement("img", { id: "userAvatar", className: "comment-avatar", src: userAvatar, alt: userName }),
                        React.createElement("div", { className: "forum-rte-input" },
                            React.createElement(ej2_react_richtexteditor_ui_1.RichTextEditorUIComponent, { ref: rteRef, placeholder: "Write your comment...", toolbarSettings: {
                                    items: [
                                        'Bold', 'Italic', 'Underline', '|',
                                        'Formats', 'BulletFormatList', 'NumberFormatList', '|',
                                        'Link', 'Undo', 'Redo'
                                    ]
                                } }),
                            React.createElement("div", { className: "forum-button-group" },
                                React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "updateBtn", cssClass: "e-primary", onClick: onPostClick }, "Post"),
                                React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "discardBtn", cssClass: "e-outline", onClick: onDiscardClick }, "Discard")))),
                    React.createElement("div", { className: "comments-container" },
                        React.createElement("label", { className: "comments-title" }, "Comments"),
                        React.createElement(ej2_react_lists_1.ListViewComponent, { id: "commentsList", ref: listViewRef, dataSource: comments, template: commentTemplate, onClick: onCommentsClick }))))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null, "This sample demonstrates a forum discussion component with Rich Text Editor UI and ListView for displaying and managing comments.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null, "The Rich Text Editor UI is integrated with Syncfusion ListView component to create a forum discussion interface. Users can write formatted comments using the RTE, then submit them to display in the ListView. Each comment item shows the author's avatar, name, timestamp, and provides copy and delete action buttons."))));
};
exports.default = ForumDiscussion;
