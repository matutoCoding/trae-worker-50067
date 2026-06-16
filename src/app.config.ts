export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/schedule/index',
    'pages/memorial/index',
    'pages/mine/index',
    'pages/registration/index',
    'pages/vessel/index',
    'pages/ceremony/index',
    'pages/reception/index',
    'pages/subsidy/index',
    'pages/feedback/index',
    'pages/memorial-detail/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#1E88E5',
    navigationBarTitleText: '海葬服务',
    navigationBarTextStyle: 'white',
    backgroundColor: '#F5F7FA'
  },
  tabBar: {
    color: '#86909C',
    selectedColor: '#1E88E5',
    backgroundColor: '#FFFFFF',
    borderStyle: 'black',
    list: [
      {
        pagePath: 'pages/index/index',
        text: '首页'
      },
      {
        pagePath: 'pages/schedule/index',
        text: '批次安排'
      },
      {
        pagePath: 'pages/memorial/index',
        text: '纪念服务'
      },
      {
        pagePath: 'pages/mine/index',
        text: '我的'
      }
    ]
  }
})
