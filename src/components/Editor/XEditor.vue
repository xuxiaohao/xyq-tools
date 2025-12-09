<template>
  <div ref="editorRef" :style="style"> </div>
</template>
<script setup lang="ts">
  import { getCSSValue } from '@/utils/dom/style';
  import * as monaco from 'monaco-editor';
  import { computed, onMounted, onUnmounted, ref, shallowRef, watch } from 'vue';
  import jsonWorker from 'monaco-editor/esm/vs/language/json/json.worker?worker';
  import cssWorker from 'monaco-editor/esm/vs/language/css/css.worker?worker';
  import htmlWorker from 'monaco-editor/esm/vs/language/html/html.worker?worker';
  import tsWorker from 'monaco-editor/esm/vs/language/typescript/ts.worker?worker';
  import EditorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker';
  // @ts-ignore: worker
  self.MonacoEnvironment = {
    getWorker(_: string, label: string) {
      if (label === 'json') {
        return new jsonWorker();
      }
      if (['css', 'scss', 'less'].includes(label)) {
        return new cssWorker();
      }
      if (['html', 'handlebars', 'razor'].includes(label)) {
        return new htmlWorker();
      }
      if (['typescript', 'javascript'].includes(label)) {
        return new tsWorker();
      }
      return new EditorWorker();
    },
  };

  const model = defineModel<string>();

  const props = defineProps({
    height: {
      type: [Number, String],
      default: 400,
    },
    language: {
      type: String,
      default: 'json',
    },
    lazy: {
      type: Boolean,
      default: false,
    },
    options: {
      type: Object as PropType<monaco.editor.IStandaloneEditorConstructionOptions>,
      default() {
        return {};
      },
    },
  });

  const emit = defineEmits<(e: 'onChange', value: string) => void>();

  const style = computed(() => {
    return {
      height: getCSSValue(props.height),
      width: '100%',
    };
  });

  const editorRef = ref();
  let editor: monaco.editor.IStandaloneCodeEditor;

  onMounted(() => {
    if (editorRef.value) {
      editor = monaco.editor.create(editorRef.value, {
        language: props.language,
        theme: 'vs-dark',
        lineNumbers: 'on',
        readOnly: false,
        automaticLayout: true,
        minimap: {
          enabled: false,
        },
        ...props.options,
        value: model.value,
      });

      editorDidChange(editor);
    }
  });

  watch(
    () => model.value,
    (value) => {
      if (!editor) {
        return;
      }
      const editorModel = editor.getModel() as monaco.editor.ITextModel;
      if (value != null && value !== editorModel.getValue()) {
        editor.pushUndoStop();
        editorModel.pushEditOperations(
          [],
          [
            {
              range: editorModel.getFullModelRange(),
              text: value,
            },
          ]
        );
        editor.pushUndoStop();
      }
    }
  );

  function editorDidChange(editor) {
    const eventName = props.lazy ? 'onDidBlurEditorText' : 'onDidChangeModelContent';

    editor[eventName](() => {
      const newValue = editor.getValue();

      // 数据变化同步数据
      if (newValue !== model.value) {
        emit('onChange', newValue);
      }
    });
  }

  onUnmounted(() => {
    editor?.dispose();
  });
</script>
