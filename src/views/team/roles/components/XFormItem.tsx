import {
  ComputedRef,
  computed,
  defineComponent,
  inject,
  ref,
  h,
  resolveComponent,
  unref,
} from 'vue';
import $styles from './style.module.less';
import { EditOutlined } from '@vicons/antd';
import { isString } from 'lodash';

function getComponent(value, options: Game.Factor['editOptions']) {
  const component: any = isString(options?.component)
    ? resolveComponent((options?.component as string) || 'n-input-number')
    : options?.component;
  const props = {};
  if (options?.props) {
    for (let key in options.props) {
      props[key] = unref(options.props[key]);
    }
  }

  return h(
    component,
    {
      size: 'small',
      value,
      ...props,
    },
    options?.slots
  );
}

export default defineComponent({
  name: 'XFormItem',
  props: {
    label: {
      type: String,
      default: '',
    },
    labelWidth: {
      type: Number,
    },
    editOptions: {
      type: Object as PropType<any>,
      default: null,
    },
    value: {
      type: Object as PropType<ComputedRef<string | number>>,
      default: '',
    },
    format: {
      type: Function as PropType<(v) => any>,
    },
  },
  setup(props, {}) {
    const labelWidth = inject('labelWidth');
    const labelWidthRef = computed(() => props.labelWidth || labelWidth);

    //是否可编辑
    const editable = computed(() => !!props.editOptions);
    const isEdit = ref(editable.value);
    const valueRef = computed(() => props.value.value);

    return {
      labelWidthRef,
      editable,
      isEdit,
      valueRef,
    };
  },
  render() {
    const { $props, isEdit, editable, valueRef } = this;

    return (
      <n-form-item
        class="x-form-item"
        label-placement="left"
        label-width={this.labelWidthRef}
        show-feedback={false}
      >
        {{
          label: () => <span class={$styles['x-form-item-label']}>{this.$props.label}</span>,
          default: () => {
            return (
              <div class={$styles['n-form-item-blank']}>
                {this.$slots.default ? (
                  this.$slots.default()
                ) : (
                  <>
                    {!isEdit ? (
                      <>
                        {$props.format ? $props.format(valueRef) : valueRef}
                        {editable && (
                          <n-button
                            v-if="editable"
                            text
                            onClick={() => {
                              this.isEdit = true;
                            }}
                          >
                            <n-icon>
                              <EditOutlined></EditOutlined>
                            </n-icon>
                          </n-button>
                        )}
                      </>
                    ) : (
                      getComponent(valueRef, $props.editOptions)
                    )}
                  </>
                )}
              </div>
            );
          },
        }}
      </n-form-item>
    );
  },
});
