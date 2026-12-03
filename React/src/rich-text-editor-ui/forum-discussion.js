"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
exports.ForumDiscussion = void 0;
var React = require("react");
require("./forum-discussion.css");
var ej2_react_richtexteditor_ui_1 = require("@syncfusion/ej2-react-richtexteditor-ui");
var ej2_react_lists_1 = require("@syncfusion/ej2-react-lists");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var sample_base_1 = require("../common/sample-base");
var ForumDiscussion = /** @class */ (function (_super) {
    __extends(ForumDiscussion, _super);
    function ForumDiscussion() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.rteObj = null;
        _this.listViewObj = null;
        _this.userAvatar = 'src/rich-text-editor-ui/images/1.png';
        _this.userName = 'Selma Rose';
        _this.comments = [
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
        _this.commentTemplate = function (data) { return (React.createElement("div", { className: "comment-item" },
            React.createElement("img", { className: "comment-avatar", src: data.author === _this.userName ? _this.userAvatar : data.avatar, alt: data.author }),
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
        _this.clearEditor = function () {
            if (_this.rteObj) {
                _this.rteObj.value = '';
                _this.rteObj.refresh();
            }
        };
        _this.onPostClick = function () {
            if (!_this.rteObj) {
                return;
            }
            var content = _this.rteObj.getHtml() || '';
            if (!_this.stripHtml(content)) {
                return;
            }
            var now = new Date();
            var newComment = {
                id: now.getTime(),
                author: _this.userName,
                avatar: _this.userAvatar,
                content: content,
                dateLabel: now.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
                timeLabel: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
            };
            _this.comments = __spreadArray([newComment], _this.comments, true);
            if (_this.listViewObj) {
                _this.listViewObj.dataSource = _this.comments;
            }
            _this.clearEditor();
        };
        _this.onDiscardClick = function () {
            _this.clearEditor();
        };
        _this.onCommentsClick = function (e) {
            var target = e.target.closest('.action-btn');
            if (!target) {
                return;
            }
            var item = target.closest('.e-list-item');
            if (!item) {
                return;
            }
            var id = Number(item.getAttribute('data-uid'));
            var comment = _this.comments.find(function (c) { return c.id === id; });
            if (!comment) {
                return;
            }
            if (target.classList.contains('copy-btn')) {
                if (navigator && navigator.clipboard) {
                    navigator.clipboard.writeText(_this.stripHtml(comment.content));
                }
            }
            else if (target.classList.contains('delete-btn')) {
                _this.comments = _this.comments.filter(function (c) { return c.id !== id; });
                if (_this.listViewObj) {
                    _this.listViewObj.dataSource = _this.comments;
                }
            }
        };
        return _this;
    }
    ForumDiscussion.prototype.stripHtml = function (html) {
        var tempDiv = document.createElement('div');
        tempDiv.innerHTML = html;
        return (tempDiv.textContent || tempDiv.innerText || '').trim();
    };
    ForumDiscussion.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: "control-pane" },
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { className: "sample-container" },
                    React.createElement("div", { className: "forum-section" },
                        React.createElement("div", { className: "forum-header" },
                            React.createElement("span", { className: "forum-icon" }, "\uD83D\uDCAC"),
                            React.createElement("span", { className: "forum-title" }, "Discussion")),
                        React.createElement("div", { className: "forum-rte-container" },
                            React.createElement("img", { id: "userAvatar", className: "comment-avatar", src: this.userAvatar, alt: this.userName }),
                            React.createElement("div", { className: "forum-rte-input" },
                                React.createElement(ej2_react_richtexteditor_ui_1.RichTextEditorUIComponent, { ref: function (scope) { _this.rteObj = scope; }, placeholder: "Write your comment...", toolbarSettings: {
                                        items: [
                                            'Bold', 'Italic', 'Underline', '|',
                                            'Formats', 'BulletFormatList', 'NumberFormatList', '|',
                                            'Link', 'Undo', 'Redo'
                                        ]
                                    } }),
                                React.createElement("div", { className: "forum-button-group" },
                                    React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "updateBtn", cssClass: "e-primary", onClick: this.onPostClick }, "Post"),
                                    React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "discardBtn", cssClass: "e-outline", onClick: this.onDiscardClick }, "Discard")))),
                        React.createElement("div", { className: "comments-container" },
                            React.createElement("label", { className: "comments-title" }, "Comments"),
                            React.createElement(ej2_react_lists_1.ListViewComponent, { id: "commentsList", ref: function (scope) { _this.listViewObj = scope; }, dataSource: this.comments, template: this.commentTemplate, onClick: this.onCommentsClick }))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates a forum discussion component with Rich Text Editor UI and ListView for displaying and managing comments.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "The Rich Text Editor UI is integrated with Syncfusion ListView component to create a forum discussion interface. Users can write formatted comments using the RTE, then submit them to display in the ListView. Each comment item shows the author's avatar, name, timestamp, and provides copy and delete action buttons."))));
    };
    return ForumDiscussion;
}(sample_base_1.SampleBase));
exports.ForumDiscussion = ForumDiscussion;
