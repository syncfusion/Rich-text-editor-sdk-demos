import { createRoot } from 'react-dom/client';
/**
 * Rich Text Editor insert emoticons sample
 */
import { HtmlEditor, Image, Inject, IToolbarItems, Link, NodeSelection, QuickToolbar, RichTextEditorComponent, Toolbar, ToolbarSettingsModel, EmojiPicker, PasteCleanup, Table, Video, Audio, ClipBoardCleanup, AutoFormat} from '@syncfusion/ej2-react-richtexteditor';
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { SampleBase } from './sample-base';

export class InsertEmoticons extends SampleBase<{}, {}> {

  private rteObj: RichTextEditorComponent;
  private rteSectionEle: HTMLDivElement = null;
  private rteSectionRef: React.Ref<HTMLDivElement>;

  constructor(props) {
    super(props);
    this.rteSectionRef = element => {
      this.rteSectionEle = element;
    };
  }
  
  // Rich Text Editor items list
  private items: (string | IToolbarItems)[] = ['Bold', 'Italic', 'Underline', '|', 'Formats', 'Alignments', 'Blockquote', 'OrderedList',
    'UnorderedList', '|', 'CreateLink', 'Image', '|', 'SourceCode', 'EmojiPicker', '|', 'Undo', 'Redo'
  ];

  //Rich Text Editor ToolbarSettings
  private toolbarSettings: ToolbarSettingsModel = {
    items: this.items
  };

 
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section e-rte-custom-tbar-section' id="rteCustomTool">
          <div className='rte-control-section' ref={this.rteSectionRef} id='rteSection'>
            <RichTextEditorComponent id="EmotionIconstRTE" ref={(scope) => { this.rteObj = scope }}
              toolbarSettings={this.toolbarSettings}>
              <div style={{display: 'block' }}><p style={{ marginRight: '10px' }}>An emoji picker in a Rich Text Editor is a tool that allows users to easily add emojis or emoticons to their text. Typically, it is a small window or panel that displays a variety of emojis, arranged in different categories, such as smileys, animals, food, and so on. Users can select the desired emoji by clicking on it or by typing its name in a search bar. </p></div>  
              <Inject services={[HtmlEditor, Toolbar, Link, Image, QuickToolbar, EmojiPicker, PasteCleanup, Table, Video, Audio, ClipBoardCleanup, AutoFormat]} />
            </RichTextEditorComponent>
          </div>
        </div>
      </div>
    );
  }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<InsertEmoticons />);