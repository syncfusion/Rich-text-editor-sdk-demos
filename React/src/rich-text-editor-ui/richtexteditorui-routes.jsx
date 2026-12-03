import { Route } from 'react-router-dom';
import * as React from 'react';
import BasicEditing from './basic-editing-functional';
import FullFeaturedEditing from './full-featured-editing-functional';
import InlineEditing from './inline-editing-functional';
import ToolbarConfiguration from './toolbar-functional';
import { SlashCommandSample } from './slash-commands';
import Properties from './properties-functional';
import Methods from './methods-functional';
import Events from './events-functional';
import EmailCompose from './email-composer-functional';
import ForumDiscussion from './forum-discussion-functional';
import HtmlPreview from './html-preview-functional';
import EditingInDialog from './editing-in-dialog-functional';
import ChatUI from './chat-ui-functional';
import Tab from './tab-functional';
export const richtexteditoruiRoutes = (<>
         <Route path='/:theme/rich-text-editor-ui/basic-editing' Component={BasicEditing}/>
         <Route path='/:theme/rich-text-editor-ui/full-featured-editing' Component={FullFeaturedEditing}/>
         <Route path='/:theme/rich-text-editor-ui/inline-editing' Component={InlineEditing}/>
         <Route path='/:theme/rich-text-editor-ui/toolbar' Component={ToolbarConfiguration}/>
         <Route path='/:theme/rich-text-editor-ui/slash-commands' Component={SlashCommandSample}/>
         <Route path='/:theme/rich-text-editor-ui/properties' Component={Properties}/>
         <Route path='/:theme/rich-text-editor-ui/methods' Component={Methods}/>
         <Route path='/:theme/rich-text-editor-ui/events' Component={Events}/>
         <Route path='/:theme/rich-text-editor-ui/email-composer' Component={EmailCompose}/>
         <Route path='/:theme/rich-text-editor-ui/forum-discussion' Component={ForumDiscussion}/>
         <Route path='/:theme/rich-text-editor-ui/html-preview' Component={HtmlPreview}/>
         <Route path='/:theme/rich-text-editor-ui/editing-in-dialog' Component={EditingInDialog}/>
         <Route path='/:theme/rich-text-editor-ui/chat-ui' Component={ChatUI}/>
         <Route path='/:theme/rich-text-editor-ui/tab' Component={Tab}/>

    </>);
export const richtexteditoruiCategory = { "basic-editing": { "name": "Basic Editing", "category": "Editor" }, "full-featured-editing": { "name": "Full-Featured Editing", "category": "Editor" }, "inline-editing": { "name": "Inline Editing", "category": "Editor" }, "toolbar": { "name": "Toolbar", "category": "Features" }, "slash-commands": { "name": "Slash Commands", "category": "Features" }, "properties": { "name": "Properties", "category": "API" }, "methods": { "name": "Methods", "category": "API" }, "events": { "name": "Events", "category": "API" }, "email-composer": { "name": "Email Composer", "category": "Use Cases" }, "forum-discussion": { "name": "Forum Post Editor", "category": "Use Cases" }, "html-preview": { "name": "HTML Preview", "category": "Use Cases" }, "editing-in-dialog": { "name": "Editor in Dialog", "category": "Integration" }, "chat-ui": { "name": "Chat UI", "category": "Integration" }, "tab": { "name": "Tab", "category": "Integration" }, "defaultSample": "rich-text-editor-ui/basic-editing" };
