namespace BlazorDemos
{
    internal partial class SampleConfig
    {
        internal SampleConfig()
        {
#if SERVER
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "Smart Rich Text Editor",
                Category = "Smart Components",
                Directory = "AISamples",
                Samples = AISmartRichTextEditor,
                ControllerName = "AISmartRichTextEditor",
                DemoPath = "ai-smart-rich-text-editor/overview",
                ComponentIconName = "richtexteditor"
            });
#endif
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "Rich Text Editor",
                Category = "File Viewers & Editors",
                Directory = "RichTextEditor/RichTextEditor",
                Samples = RichTextEditor,
                ControllerName = "RichTextEditor",
                DemoPath = "rich-text-editor/overview"
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "Markdown Editor",
                Category = "File Viewers & Editors",
                Directory = "RichTextEditor/MarkdownEditor",
                Samples = MarkdownEditor,
                ControllerName = "MarkdownEditor",
                DemoPath = "markdown-editor/overview"
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "Block Editor",
                Category = "File Viewers & Editors",
                Directory = "BlockEditor/BlockEditor",
                Samples = BlockEditor,
                ControllerName = "BlockEditor",
                DemoPath = "block-editor/overview"
            });
#if SERVER
#endif
        }
    }
}

