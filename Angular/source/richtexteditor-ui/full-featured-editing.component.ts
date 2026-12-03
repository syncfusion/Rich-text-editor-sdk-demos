import { Component, ViewEncapsulation, ViewChild } from '@angular/core';
import { RichTextEditorUIComponent, RichTextEditorUIModule, SlashCommandService, SlashCommandSettingsModel, ValueFormat } from '@syncfusion/ej2-angular-richtexteditor-ui';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { FULL_FEATURED_CONTENT } from './full-featured-content';

@Component({
    selector: 'control-content',
    templateUrl: 'full-featured-editing.html',
    standalone: true,
    imports: [RichTextEditorUIModule, SBActionDescriptionComponent, SBDescriptionComponent],
    providers: [SlashCommandService]
})
export class FullFeaturedEditingComponent {

    @ViewChild('editor')
    public editor: RichTextEditorUIComponent;

    public value: ValueFormat = FULL_FEATURED_CONTENT;

    public tools = {
        items: [
            'Undo', 'Redo', '|', 'Formats', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'InlineCode', '|', 'FontName', 'FontSize', '|', 'LowerCase', 'UpperCase', '|', 'Superscript', 'Subscript' , '|',  'FontColor', 'BackgroundColor', '|', 'BulletFormatList', 'NumberFormatList', '|', 'Link', 'Image', 'Table', '|', 'Indent', 'Outdent', '|', 'Alignment', '|', 'HorizontalLine', 'Quote', 'CodeBlock', '|', 'ClearFormat'
        ]
    };

    public slashCommandSettings: SlashCommandSettingsModel = {
        enable: true
    };
}
