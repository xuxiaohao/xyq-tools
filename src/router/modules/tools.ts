import { RouteRecordRaw } from 'vue-router';
import { Layout } from '@/router/constant';
import { ToolOutlined } from '@vicons/antd';
import { renderIcon } from '@/utils/index';

const routeName = 'tools';

/**
 * @param name 路由名称, 必须设置,且不能重名
 * @param meta 路由元信息（路由附带扩展信息）
 * @param redirect 重定向地址, 访问这个路由时,自定进行重定向
 * @param meta.disabled 禁用整个菜单
 * @param meta.title 菜单名称
 * @param meta.icon 菜单图标
 * @param meta.keepAlive 缓存该路由
 * @param meta.sort 排序越小越排前
 * */
const routes: Array<RouteRecordRaw> = [
  {
    path: '/tools',
    name: routeName,
    redirect: '/tools/accounting',
    component: Layout,
    meta: {
      title: '工具箱',
      icon: renderIcon(ToolOutlined),
      sort: 0,
    },
    children: [
      {
        path: 'jizhang',
        name: `JizhangView`,
        meta: {
          title: '记账本',
        },
        component: () => import('@/views/tools/jizhang/JizhangView.vue'),
      },
      {
        path: 'evolution',
        name: `${routeName}_evolution`,
        meta: {
          title: '角色提升',
          keepAlive: true,
        },
        component: () => import('@/views/dashboard/workplace/workplace.vue'),
      },
      {
        path: 'keju',
        name: `KejuView`,
        meta: {
          title: '科举答题器',
          keepAlive: true,
        },
        component: () => import('@/views/tools/keju/KejuView.vue'),
      },
      {
        path: 'watu',
        name: `WatuView`,
        meta: {
          title: '挖图小助手',
          keepAlive: true,
        },
        component: () =>
          import('@/views/tools/watu/WatuView.vue').then((m) => {
            console.log(m);

            return m;
          }),
      },
    ],
  },
];

export default routes;
