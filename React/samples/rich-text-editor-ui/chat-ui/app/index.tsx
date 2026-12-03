import { createRoot } from 'react-dom/client';
import * as React from 'react';

import { ChatUIComponent, UserModel } from '@syncfusion/ej2-react-interactive-chat';
import { RichTextEditorUIComponent } from '@syncfusion/ej2-react-richtexteditor-ui';
import { SampleBase } from './sample-base';

interface IChatMessage {
    id: string;
    text: string;
    author: UserModel;
    replyTo?: {
        user: UserModel;
        text: string;
        messageID: string;
    };
}

const currentUserModel: UserModel = { id: 'user1', user: 'Albert' };
const michaleUserModel: UserModel = {
    id: 'user2',
    user: 'Michale Suyama',
    avatarUrl: 'https://ej2.syncfusion.com/react/demos/src/rich-text-editor-ui/images/2.png'
};

const chatMessages: IChatMessage[] = [
    { id: 'chat-message-1', author: currentUserModel,  text: 'Hi Michale, are we on track for the deadline?' },
    { id: 'chat-message-2', author: michaleUserModel, text: 'Yes, the design phase is complete.' },
    { id: 'chat-message-3', author: currentUserModel,  text: 'I will review it and send feedback by today.' },
    { id: 'chat-message-4', author: michaleUserModel, text: 'Okay.' }
];

export class ChatUi extends SampleBase<{}, {}> {
    private editorObj: RichTextEditorUIComponent | null = null;
    private messageCount: number = chatMessages.length;
    private selectedReplyMessage: IChatMessage | null = null;

    private setEditorObj = (scope: RichTextEditorUIComponent | null): void => {
        this.editorObj = scope;
    };

    private stripHtml(html: string): string {
        return html.replace(/<[^>]*>/g, '').trim();
    }

    private onRteCreated = (): void => {
        const sendBtn: HTMLElement | null =
            (this.editorObj as any)?.element?.querySelector
                ? (this.editorObj as any).element.querySelector('#editor_toolbar_send_tbar') as HTMLElement
                : null;
        if (!sendBtn) { return; }

        sendBtn.classList.remove('e-tbar-btn');
        sendBtn.classList.add('e-primary');

        sendBtn.onclick = (): void => {
            const rte: any = this.editorObj;
            if (!rte) { return; }

            const html: string = rte.getHtml();
            const plainText: string = this.stripHtml(html);
            if (!plainText) { return; }

            const newMessage: IChatMessage = {
                id: `chat-message-${++this.messageCount}`,
                author: currentUserModel,
                text: html
            };

            if (this.selectedReplyMessage) {
                newMessage.replyTo = {
                    user: this.selectedReplyMessage.author,
                    text: this.selectedReplyMessage.text,
                    messageID: this.selectedReplyMessage.id
                };
            }

            if (rte && rte.element) {
                const chatEl: HTMLElement | null = rte.element.closest('#chatContainer');
                const chatUIInstance: any = (chatEl as any)?.ej2_instances?.[0];
                if (chatUIInstance && typeof chatUIInstance.addMessage === 'function') {
                    chatUIInstance.addMessage(newMessage);
                }
            }

            const chatEl: HTMLElement | null =
                (this.editorObj as any)?.element?.closest?.('#chatContainer') as HTMLElement;
            const replyPreview: HTMLElement | null =
                chatEl?.querySelector('.e-footer .e-reply-wrapper') || null;
            if (replyPreview) { replyPreview.remove(); }

            this.selectedReplyMessage = null;
            rte.value = '';
            rte.dataBind();
            rte.focusIn()
        };
    };

    private onMessageToolbarItemClicked = (args: any): void => {
        const item: any = args.item.properties || args.item;
        if (item && item.tooltipText === 'Reply') {
            this.selectedReplyMessage = (args.message.properties || args.message) as IChatMessage;
        }
    };

    private footerTemplate = (): JSX.Element => (
        <div className="custom-footer">
            <RichTextEditorUIComponent
                id="editor"
                ref={this.setEditorObj}
                placeholder="Type a message..."
                valueFormat="html"
                created={this.onRteCreated}
                slashCommandSettings={{ enable: true }}
                toolbarSettings={{
                    position: 'Bottom',
                    items: [
                        'Bold', 'Italic', 'Underline', 'Strikethrough', '|',
                        'BulletFormatList', 'NumberFormatList', '|',
                        'Formats', 'FontColor', 'FontSize', 'BackgroundColor', '|',
                        'Quote', 'Link', 'CodeBlock', 'Image', '|',
                        {
                            align: 'Right',
                            id: 'send_tbar',
                            tooltipText: 'Send Message',
                            actionId: 'sendMessage',
                            prefixIcon: 'e-icons e-send'
                        } as any
                    ]
                }}
            />
        </div>
    );

    public render(): JSX.Element {
        return (
            <div className="control-pane">
                <div className="control-section">
                    <div className="sample-container">
                        <div className="chat-section">
                            <ChatUIComponent
                                id="chatContainer"
                                headerText="Michale Suyama"
                                headerIconCss="chat_user2_avatar"
                                messages={chatMessages as any}
                                user={currentUserModel}
                                showTimeBreak={true}
                                loadOnDemand={true}
                                footerTemplate={this.footerTemplate}
                                messageToolbarSettings={{
                                    itemClicked: this.onMessageToolbarItemClicked as any
                                }}
                            />
                        </div>
                    </div>
                </div>


            </div>
        );
    }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<ChatUi />);