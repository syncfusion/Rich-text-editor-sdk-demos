import RichTextEditoraiassistanteditor from './ai-rich-text-editor/ai-assistant-editor.vue'; 
import BlockEditoroverview from './block-editor/overview.vue'; 
import BlockEditorpasteSettings from './block-editor/pasteSettings.vue'; 
import BlockEditorapi from './block-editor/api.vue'; 
import BlockEditorevents from './block-editor/events.vue'; 
import BlockEditortemplateGallery from './block-editor/templateGallery.vue'; 
import BlockEditormarkdown from './block-editor/markdown.vue'; 
import MarkdownEditoroverview from './mark-down-editor/overview.vue'; 
import MarkdownEditordefaultfunctionalities from './mark-down-editor/default-functionalities.vue'; 
import MarkdownEditorformat from './mark-down-editor/format.vue'; 
import MarkdownEditormentionintegration from './mark-down-editor/mention-integration.vue'; 
import ModernRichTextEditorbasicediting from './rich-text-editor-ui/basic-editing.vue'; 
import ModernRichTextEditorfullfeaturedediting from './rich-text-editor-ui/full-featured-editing.vue'; 
import ModernRichTextEditorinlineediting from './rich-text-editor-ui/inline-editing.vue'; 
import ModernRichTextEditortoolbar from './rich-text-editor-ui/toolbar.vue'; 
import ModernRichTextEditorslashcommands from './rich-text-editor-ui/slash-commands.vue'; 
import ModernRichTextEditorproperties from './rich-text-editor-ui/properties.vue'; 
import ModernRichTextEditormethods from './rich-text-editor-ui/methods.vue'; 
import ModernRichTextEditorevents from './rich-text-editor-ui/events.vue'; 
import ModernRichTextEditoremailcomposer from './rich-text-editor-ui/email-composer.vue'; 
import ModernRichTextEditorforumdiscussion from './rich-text-editor-ui/forum-discussion.vue'; 
import ModernRichTextEditorhtmlpreview from './rich-text-editor-ui/html-preview.vue'; 
import ModernRichTextEditoreditorindialog from './rich-text-editor-ui/editor-in-dialog.vue'; 
import ModernRichTextEditorchatui from './rich-text-editor-ui/chat-ui.vue'; 
import ModernRichTextEditortab from './rich-text-editor-ui/tab.vue'; 
import RichTextEditortools from './rich-text-editor/tools.vue'; 
import RichTextEditordefault from './rich-text-editor/default.vue'; 
import RichTextEditoraiassistant from './rich-text-editor/ai-assistant.vue'; 
import RichTextEditorimage from './rich-text-editor/image.vue'; 
import RichTextEditorinsertmedia from './rich-text-editor/insert-media.vue'; 
import RichTextEditorinline from './rich-text-editor/inline.vue'; 
import RichTextEditorpastecleanup from './rich-text-editor/paste-cleanup.vue'; 
import RichTextEditorformatpainter from './rich-text-editor/format-painter.vue'; 
import RichTextEditoriframe from './rich-text-editor/iframe.vue'; 
import RichTextEditorprint from './rich-text-editor/print.vue'; 
import RichTextEditorajaxload from './rich-text-editor/ajax-load.vue'; 
import RichTextEditorresizeeditor from './rich-text-editor/resize-editor.vue'; 
import RichTextEditorapi from './rich-text-editor/api.vue'; 
import RichTextEditorformvalidation from './rich-text-editor/form-validation.vue'; 
import RichTextEditorenterkeyconfiguration from './rich-text-editor/enter-key-configuration.vue'; 
import RichTextEditorevents from './rich-text-editor/events.vue'; 
import RichTextEditorblogposting from './rich-text-editor/blog-posting.vue'; 
import RichTextEditorautosave from './rich-text-editor/auto-save.vue'; 
import RichTextEditortwowaybinding from './rich-text-editor/two-way-binding.vue'; 
import RichTextEditorfilebrowser from './rich-text-editor/file-browser.vue'; 
import RichTextEditorinsertemoticons from './rich-text-editor/insert-emoticons.vue'; 
import RichTextEditoronlinehtmleditor from './rich-text-editor/online-html-editor.vue'; 
import RichTextEditorimageeditorintegration from './rich-text-editor/image-editor-integration.vue'; 
import RichTextEditormailmerge from './rich-text-editor/mail-merge.vue'; 
import RichTextEditorexportdocument from './rich-text-editor/export-document.vue'; 
import RichTextEditorimportword from './rich-text-editor/import-word.vue'; 
import RichTextEditormentionintegration from './rich-text-editor/mention-integration.vue'; 
import RichTextEditorslashcommands from './rich-text-editor/slash-commands.vue'; 
import RichTextEditortypes from './rich-text-editor/types.vue'; 
import RichTextEditorbottomtoolbar from './rich-text-editor/bottom-toolbar.vue'; 
import RichTextEditorquickformattoolbar from './rich-text-editor/quick-format-toolbar.vue'; 
import RichTextEditorinsertspecialcharacters from './rich-text-editor/insert-special-characters.vue'; 
export default [{path: '/', redirect: '/tailwind3/rich-text-editor/tools'},{ path: '/:theme/ai-rich-text-editor/ai-assistant-editor.html', component: RichTextEditoraiassistanteditor, meta: {"eCompName":"Rich Text Editor","eSampleName":"AI Assistant","eCategoryName":"Rich Text Editor"} }
,{ path: '/:theme/block-editor/overview.html', component: BlockEditoroverview, meta: {"eCompName":"Block Editor","eSampleName":"Overview","eCategoryName":"Block Editor"} }
,{ path: '/:theme/block-editor/pasteSettings.html', component: BlockEditorpasteSettings, meta: {"eCompName":"Block Editor","eSampleName":"Paste Cleanup","eCategoryName":"Block Editor"} }
,{ path: '/:theme/block-editor/api.html', component: BlockEditorapi, meta: {"eCompName":"Block Editor","eSampleName":"API","eCategoryName":"Block Editor"} }
,{ path: '/:theme/block-editor/events.html', component: BlockEditorevents, meta: {"eCompName":"Block Editor","eSampleName":"Events","eCategoryName":"Block Editor"} }
,{ path: '/:theme/block-editor/templateGallery.html', component: BlockEditortemplateGallery, meta: {"eCompName":"Block Editor","eSampleName":"Template Gallery","eCategoryName":"Use Cases"} }
,{ path: '/:theme/block-editor/markdown.html', component: BlockEditormarkdown, meta: {"eCompName":"Block Editor","eSampleName":"Markdown Blocks","eCategoryName":"Use Cases"} }
,{ path: '/:theme/mark-down-editor/overview.html', component: MarkdownEditoroverview, meta: {"eCompName":"Markdown Editor","eSampleName":"Overview","eCategoryName":"Markdown Editor"} }
,{ path: '/:theme/mark-down-editor/default-functionalities.html', component: MarkdownEditordefaultfunctionalities, meta: {"eCompName":"Markdown Editor","eSampleName":"Default Functionalities","eCategoryName":"Markdown Editor"} }
,{ path: '/:theme/mark-down-editor/format.html', component: MarkdownEditorformat, meta: {"eCompName":"Markdown Editor","eSampleName":"Custom Format","eCategoryName":"Markdown Editor"} }
,{ path: '/:theme/mark-down-editor/mention-integration.html', component: MarkdownEditormentionintegration, meta: {"eCompName":"Markdown Editor","eSampleName":"@ Mention","eCategoryName":"Markdown Editor"} }
,{ path: '/:theme/rich-text-editor-ui/basic-editing.html', component: ModernRichTextEditorbasicediting, meta: {"eCompName":"Modern Rich Text Editor","eSampleName":"Basic Editing","eCategoryName":"Editor"} }
,{ path: '/:theme/rich-text-editor-ui/full-featured-editing.html', component: ModernRichTextEditorfullfeaturedediting, meta: {"eCompName":"Modern Rich Text Editor","eSampleName":"Full-Featured Editing","eCategoryName":"Editor"} }
,{ path: '/:theme/rich-text-editor-ui/inline-editing.html', component: ModernRichTextEditorinlineediting, meta: {"eCompName":"Modern Rich Text Editor","eSampleName":"Inline Editing","eCategoryName":"Editor"} }
,{ path: '/:theme/rich-text-editor-ui/toolbar.html', component: ModernRichTextEditortoolbar, meta: {"eCompName":"Modern Rich Text Editor","eSampleName":"Toolbar","eCategoryName":"Features"} }
,{ path: '/:theme/rich-text-editor-ui/slash-commands.html', component: ModernRichTextEditorslashcommands, meta: {"eCompName":"Modern Rich Text Editor","eSampleName":"Slash Commands","eCategoryName":"Features"} }
,{ path: '/:theme/rich-text-editor-ui/properties.html', component: ModernRichTextEditorproperties, meta: {"eCompName":"Modern Rich Text Editor","eSampleName":"Properties","eCategoryName":"API"} }
,{ path: '/:theme/rich-text-editor-ui/methods.html', component: ModernRichTextEditormethods, meta: {"eCompName":"Modern Rich Text Editor","eSampleName":"Methods","eCategoryName":"API"} }
,{ path: '/:theme/rich-text-editor-ui/events.html', component: ModernRichTextEditorevents, meta: {"eCompName":"Modern Rich Text Editor","eSampleName":"Events","eCategoryName":"API"} }
,{ path: '/:theme/rich-text-editor-ui/email-composer.html', component: ModernRichTextEditoremailcomposer, meta: {"eCompName":"Modern Rich Text Editor","eSampleName":"Email Composer","eCategoryName":"Use Cases"} }
,{ path: '/:theme/rich-text-editor-ui/forum-discussion.html', component: ModernRichTextEditorforumdiscussion, meta: {"eCompName":"Modern Rich Text Editor","eSampleName":"Forum Post Editor ","eCategoryName":"Use Cases"} }
,{ path: '/:theme/rich-text-editor-ui/html-preview.html', component: ModernRichTextEditorhtmlpreview, meta: {"eCompName":"Modern Rich Text Editor","eSampleName":"HTML Preview ","eCategoryName":"Use Cases"} }
,{ path: '/:theme/rich-text-editor-ui/editor-in-dialog.html', component: ModernRichTextEditoreditorindialog, meta: {"eCompName":"Modern Rich Text Editor","eSampleName":"Editor in Dialog","eCategoryName":"Integration"} }
,{ path: '/:theme/rich-text-editor-ui/chat-ui.html', component: ModernRichTextEditorchatui, meta: {"eCompName":"Modern Rich Text Editor","eSampleName":"Chat UI","eCategoryName":"Integration"} }
,{ path: '/:theme/rich-text-editor-ui/tab.html', component: ModernRichTextEditortab, meta: {"eCompName":"Modern Rich Text Editor","eSampleName":"Tab","eCategoryName":"Integration"} }
,{ path: '/:theme/rich-text-editor/tools.html', component: RichTextEditortools, meta: {"eCompName":"Rich Text Editor","eSampleName":"Overview","eCategoryName":"Rich Text Editor"} }
,{ path: '/:theme/rich-text-editor/default.html', component: RichTextEditordefault, meta: {"eCompName":"Rich Text Editor","eSampleName":"Default Functionalities","eCategoryName":"Rich Text Editor"} }
,{ path: '/:theme/rich-text-editor/ai-assistant.html', component: RichTextEditoraiassistant, meta: {"eCompName":"Rich Text Editor","eSampleName":"AI Assistant","eCategoryName":"Rich Text Editor"} }
,{ path: '/:theme/rich-text-editor/image.html', component: RichTextEditorimage, meta: {"eCompName":"Rich Text Editor","eSampleName":"Image","eCategoryName":"Rich Text Editor"} }
,{ path: '/:theme/rich-text-editor/insert-media.html', component: RichTextEditorinsertmedia, meta: {"eCompName":"Rich Text Editor","eSampleName":"Insert Media","eCategoryName":"Rich Text Editor"} }
,{ path: '/:theme/rich-text-editor/inline.html', component: RichTextEditorinline, meta: {"eCompName":"Rich Text Editor","eSampleName":"Inline","eCategoryName":"Rich Text Editor"} }
,{ path: '/:theme/rich-text-editor/paste-cleanup.html', component: RichTextEditorpastecleanup, meta: {"eCompName":"Rich Text Editor","eSampleName":"Paste from MS Word","eCategoryName":"Rich Text Editor"} }
,{ path: '/:theme/rich-text-editor/format-painter.html', component: RichTextEditorformatpainter, meta: {"eCompName":"Rich Text Editor","eSampleName":"Format Painter","eCategoryName":"Rich Text Editor"} }
,{ path: '/:theme/rich-text-editor/iframe.html', component: RichTextEditoriframe, meta: {"eCompName":"Rich Text Editor","eSampleName":"IFrame","eCategoryName":"Rich Text Editor"} }
,{ path: '/:theme/rich-text-editor/print.html', component: RichTextEditorprint, meta: {"eCompName":"Rich Text Editor","eSampleName":"Print","eCategoryName":"Rich Text Editor"} }
,{ path: '/:theme/rich-text-editor/ajax-load.html', component: RichTextEditorajaxload, meta: {"eCompName":"Rich Text Editor","eSampleName":"Ajax Content","eCategoryName":"Rich Text Editor"} }
,{ path: '/:theme/rich-text-editor/resize-editor.html', component: RichTextEditorresizeeditor, meta: {"eCompName":"Rich Text Editor","eSampleName":"Resizable Editor","eCategoryName":"Rich Text Editor"} }
,{ path: '/:theme/rich-text-editor/api.html', component: RichTextEditorapi, meta: {"eCompName":"Rich Text Editor","eSampleName":"API","eCategoryName":"Rich Text Editor"} }
,{ path: '/:theme/rich-text-editor/form-validation.html', component: RichTextEditorformvalidation, meta: {"eCompName":"Rich Text Editor","eSampleName":"Form Validation","eCategoryName":"Rich Text Editor"} }
,{ path: '/:theme/rich-text-editor/enter-key-configuration.html', component: RichTextEditorenterkeyconfiguration, meta: {"eCompName":"Rich Text Editor","eSampleName":"Enter Key Configuration","eCategoryName":"Rich Text Editor"} }
,{ path: '/:theme/rich-text-editor/events.html', component: RichTextEditorevents, meta: {"eCompName":"Rich Text Editor","eSampleName":"Events","eCategoryName":"Rich Text Editor"} }
,{ path: '/:theme/rich-text-editor/blog-posting.html', component: RichTextEditorblogposting, meta: {"eCompName":"Rich Text Editor","eSampleName":"Use Case","eCategoryName":"Rich Text Editor"} }
,{ path: '/:theme/rich-text-editor/auto-save.html', component: RichTextEditorautosave, meta: {"eCompName":"Rich Text Editor","eSampleName":"Auto Save","eCategoryName":"Rich Text Editor"} }
,{ path: '/:theme/rich-text-editor/two-way-binding.html', component: RichTextEditortwowaybinding, meta: {"eCompName":"Rich Text Editor","eSampleName":"Two Way Binding","eCategoryName":"Rich Text Editor"} }
,{ path: '/:theme/rich-text-editor/file-browser.html', component: RichTextEditorfilebrowser, meta: {"eCompName":"Rich Text Editor","eSampleName":"File Browser","eCategoryName":"Rich Text Editor"} }
,{ path: '/:theme/rich-text-editor/insert-emoticons.html', component: RichTextEditorinsertemoticons, meta: {"eCompName":"Rich Text Editor","eSampleName":"Insert Emoticons","eCategoryName":"Rich Text Editor"} }
,{ path: '/:theme/rich-text-editor/online-html-editor.html', component: RichTextEditoronlinehtmleditor, meta: {"eCompName":"Rich Text Editor","eSampleName":"Online Html Editor","eCategoryName":"Rich Text Editor"} }
,{ path: '/:theme/rich-text-editor/image-editor-integration.html', component: RichTextEditorimageeditorintegration, meta: {"eCompName":"Rich Text Editor","eSampleName":"Image Editor Integration","eCategoryName":"Rich Text Editor"} }
,{ path: '/:theme/rich-text-editor/mail-merge.html', component: RichTextEditormailmerge, meta: {"eCompName":"Rich Text Editor","eSampleName":"Mail Merge","eCategoryName":"Rich Text Editor"} }
,{ path: '/:theme/rich-text-editor/export-document.html', component: RichTextEditorexportdocument, meta: {"eCompName":"Rich Text Editor","eSampleName":"Export to Word / PDF","eCategoryName":"Export / Import"} }
,{ path: '/:theme/rich-text-editor/import-word.html', component: RichTextEditorimportword, meta: {"eCompName":"Rich Text Editor","eSampleName":"Import from Word","eCategoryName":"Export / Import"} }
,{ path: '/:theme/rich-text-editor/mention-integration.html', component: RichTextEditormentionintegration, meta: {"eCompName":"Rich Text Editor","eSampleName":"@ Mention","eCategoryName":"Mention Integration"} }
,{ path: '/:theme/rich-text-editor/slash-commands.html', component: RichTextEditorslashcommands, meta: {"eCompName":"Rich Text Editor","eSampleName":"Slash Commands","eCategoryName":"Mention Integration"} }
,{ path: '/:theme/rich-text-editor/types.html', component: RichTextEditortypes, meta: {"eCompName":"Rich Text Editor","eSampleName":"Type","eCategoryName":"Toolbar"} }
,{ path: '/:theme/rich-text-editor/bottom-toolbar.html', component: RichTextEditorbottomtoolbar, meta: {"eCompName":"Rich Text Editor","eSampleName":"Bottom Toolbar","eCategoryName":"Toolbar"} }
,{ path: '/:theme/rich-text-editor/quick-format-toolbar.html', component: RichTextEditorquickformattoolbar, meta: {"eCompName":"Rich Text Editor","eSampleName":"Quick Format Toolbar","eCategoryName":"Toolbar"} }
,{ path: '/:theme/rich-text-editor/insert-special-characters.html', component: RichTextEditorinsertspecialcharacters, meta: {"eCompName":"Rich Text Editor","eSampleName":"Insert Special Characters","eCategoryName":"Custom Tool"} }
];