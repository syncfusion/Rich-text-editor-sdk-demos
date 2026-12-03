import { createRoot } from 'react-dom/client';
/**
 * Rich Text Editor Ajax content sample
 */
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { RichTextEditorComponent, HtmlEditor, Inject, Image, Link, Toolbar, QuickToolbar, PasteCleanup, Table, Video, Audio, ClipBoardCleanup, AutoFormat } from '@syncfusion/ej2-react-richtexteditor';
import { SampleBase } from './sample-base';
import { Ajax } from '@syncfusion/ej2-base';

export class AjaxContent extends SampleBase<{}, {}> {
  private rteObj: RichTextEditorComponent;
  public rendereComplete(): void {
    let ajax: Ajax = new Ajax('./src/rich-text-editor/ajax-content.html', 'GET', false);
    ajax.send().then(
      (result: any) => {
        this.rteObj.value = result;
      });
  }
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section' id="rteAjax">
          <div className="content-wrapper">
            <RichTextEditorComponent id="ajaxloadRTE" ref={(richtexteditor) => { this.rteObj = richtexteditor }}>
              <Inject services={[HtmlEditor, Toolbar, Image, Link, QuickToolbar, PasteCleanup, Table, Video, Audio, ClipBoardCleanup, AutoFormat]} />
            </RichTextEditorComponent>
          </div>
        </div>
      </div>
    );
  }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<AjaxContent />);