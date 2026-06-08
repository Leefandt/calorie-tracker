/* ============================================
   热量追踪 · 体重管理 v3
   多用户 + BMR/TDEE + 运动 + 趋势预测
   ============================================ */

// ============================================================
// 食物数据库 (414种) - calPer100g, macros per 100g, servings
// ============================================================
const foodDatabase = [
    // --- 主食米饭 ---
    { name:'白米饭',calPer100g:133,category:'主食',carbs:28,protein:2.7,fat:0.7,servings:[{label:'小半碗',grams:75},{label:'1碗',grams:150},{label:'1大碗',grams:250}]},
    { name:'糙米饭',calPer100g:120,category:'主食',carbs:25,protein:2.7,fat:1.3,servings:[{label:'小半碗',grams:75},{label:'1碗',grams:150},{label:'1大碗',grams:250}]},
    { name:'蛋炒饭',calPer100g:188,category:'主食',carbs:28,protein:6,fat:6,servings:[{label:'小份',grams:150},{label:'1盘',grams:300},{label:'大份',grams:450}]},
    { name:'扬州炒饭',calPer100g:195,category:'主食',carbs:26,protein:8,fat:7,servings:[{label:'小份',grams:150},{label:'1盘',grams:300}]},
    { name:'盖浇饭',calPer100g:160,category:'主食',carbs:22,protein:8,fat:5,servings:[{label:'小份',grams:250},{label:'1份',grams:400}]},
    { name:'卤肉饭',calPer100g:195,category:'主食',carbs:18,protein:10,fat:10,servings:[{label:'小份',grams:250},{label:'1份',grams:400}]},
    { name:'鸡腿饭',calPer100g:175,category:'主食',carbs:20,protein:12,fat:6,servings:[{label:'小份',grams:300},{label:'1份',grams:450}]},
    { name:'排骨饭',calPer100g:190,category:'主食',carbs:18,protein:12,fat:8,servings:[{label:'小份',grams:300},{label:'1份',grams:450}]},
    { name:'咖喱饭',calPer100g:165,category:'主食',carbs:20,protein:8,fat:6,servings:[{label:'小份',grams:250},{label:'1份',grams:400}]},
    { name:'煲仔饭',calPer100g:180,category:'主食',carbs:22,protein:10,fat:7,servings:[{label:'小煲',grams:300},{label:'1煲',grams:500}]},
    { name:'黄焖鸡米饭',calPer100g:170,category:'主食',carbs:16,protein:14,fat:6,servings:[{label:'小份',grams:350},{label:'1份',grams:500}]},
    { name:'白粥',calPer100g:46,category:'主食',carbs:10,protein:1,fat:0.3,servings:[{label:'小碗',grams:200},{label:'1碗',grams:300},{label:'大碗',grams:450}]},
    { name:'小米粥',calPer100g:48,category:'主食',carbs:9,protein:1.2,fat:0.8,servings:[{label:'小碗',grams:200},{label:'1碗',grams:300}]},
    { name:'皮蛋瘦肉粥',calPer100g:65,category:'主食',carbs:8,protein:4,fat:2,servings:[{label:'小碗',grams:250},{label:'1碗',grams:400}]},
    { name:'八宝粥',calPer100g:55,category:'主食',carbs:12,protein:1.5,fat:0.3,servings:[{label:'1罐',grams:360}]},
    { name:'燕麦粥',calPer100g:72,category:'主食',carbs:12,protein:2.5,fat:1.5,servings:[{label:'小碗',grams:200},{label:'1碗',grams:300}]},

    // --- 面食 ---
    { name:'汤面',calPer100g:110,category:'面食',carbs:20,protein:4,fat:1.5,servings:[{label:'小碗',grams:250},{label:'1碗',grams:400},{label:'大碗',grams:550}]},
    { name:'牛肉面',calPer100g:130,category:'面食',carbs:16,protein:7,fat:4,servings:[{label:'小碗',grams:300},{label:'1碗',grams:450},{label:'大碗',grams:600}]},
    { name:'兰州拉面',calPer100g:125,category:'面食',carbs:17,protein:6,fat:3,servings:[{label:'小碗',grams:300},{label:'1碗',grams:450}]},
    { name:'炸酱面',calPer100g:155,category:'面食',carbs:22,protein:8,fat:4,servings:[{label:'小碗',grams:250},{label:'1碗',grams:400}]},
    { name:'担担面',calPer100g:150,category:'面食',carbs:18,protein:8,fat:6,servings:[{label:'小碗',grams:200},{label:'1碗',grams:350}]},
    { name:'热干面',calPer100g:160,category:'面食',carbs:24,protein:6,fat:5,servings:[{label:'小碗',grams:200},{label:'1碗',grams:350}]},
    { name:'油泼面',calPer100g:175,category:'面食',carbs:24,protein:8,fat:6,servings:[{label:'小碗',grams:200},{label:'1碗',grams:350}]},
    { name:'炒面',calPer100g:180,category:'面食',carbs:24,protein:7,fat:7,servings:[{label:'小份',grams:200},{label:'1份',grams:350},{label:'大份',grams:500}]},
    { name:'炒河粉',calPer100g:190,category:'面食',carbs:24,protein:6,fat:8,servings:[{label:'小份',grams:200},{label:'1份',grams:350}]},
    { name:'干炒牛河',calPer100g:200,category:'面食',carbs:22,protein:10,fat:8,servings:[{label:'小份',grams:200},{label:'1份',grams:350}]},
    { name:'凉面',calPer100g:130,category:'面食',carbs:22,protein:5,fat:3,servings:[{label:'小份',grams:200},{label:'1份',grams:350}]},
    { name:'肉酱意面',calPer100g:145,category:'面食',carbs:18,protein:7,fat:5,servings:[{label:'小份',grams:200},{label:'1份',grams:350}]},
    { name:'番茄意面',calPer100g:120,category:'面食',carbs:20,protein:4,fat:2.5,servings:[{label:'小份',grams:200},{label:'1份',grams:350}]},
    { name:'乌冬面',calPer100g:105,category:'面食',carbs:20,protein:3,fat:0.5,servings:[{label:'小碗',grams:250},{label:'1碗',grams:400}]},
    { name:'米线',calPer100g:100,category:'面食',carbs:20,protein:2,fat:1,servings:[{label:'小碗',grams:300},{label:'1碗',grams:500}]},
    { name:'酸辣粉',calPer100g:110,category:'面食',carbs:18,protein:3,fat:3,servings:[{label:'小碗',grams:300},{label:'1碗',grams:500}]},
    { name:'螺蛳粉',calPer100g:130,category:'面食',carbs:16,protein:4,fat:6,servings:[{label:'小碗',grams:300},{label:'1碗',grams:500}]},
    { name:'方便面',calPer100g:450,category:'面食',carbs:58,protein:10,fat:20,servings:[{label:'1包',grams:100},{label:'加蛋加肠',grams:180}]},

    // --- 包子饺子等 ---
    { name:'馒头',calPer100g:220,category:'主食',carbs:44,protein:7,fat:1,servings:[{label:'半个',grams:50},{label:'1个',grams:100}]},
    { name:'花卷',calPer100g:233,category:'主食',carbs:46,protein:7,fat:2,servings:[{label:'半个',grams:45},{label:'1个',grams:90}]},
    { name:'猪肉包',calPer100g:230,category:'主食',carbs:30,protein:10,fat:8,servings:[{label:'1个',grams:100},{label:'2个',grams:200}]},
    { name:'小笼包',calPer100g:220,category:'主食',carbs:26,protein:12,fat:8,servings:[{label:'半笼(4个)',grams:120},{label:'1笼(8个)',grams:240}]},
    { name:'生煎包',calPer100g:250,category:'主食',carbs:28,protein:10,fat:10,servings:[{label:'4个',grams:150},{label:'8个',grams:300}]},
    { name:'饺子(水煮)',calPer100g:200,category:'主食',carbs:24,protein:10,fat:7,servings:[{label:'6个',grams:120},{label:'10个',grams:200},{label:'15个',grams:300}]},
    { name:'饺子(煎)',calPer100g:250,category:'主食',carbs:24,protein:10,fat:13,servings:[{label:'6个',grams:120},{label:'10个',grams:200}]},
    { name:'馄饨',calPer100g:180,category:'主食',carbs:22,protein:9,fat:6,servings:[{label:'小碗(8个)',grams:150},{label:'1碗(12个)',grams:250}]},
    { name:'锅贴',calPer100g:240,category:'主食',carbs:26,protein:10,fat:10,servings:[{label:'4个',grams:100},{label:'8个',grams:200}]},
    { name:'烧卖',calPer100g:220,category:'主食',carbs:28,protein:8,fat:8,servings:[{label:'4个',grams:120},{label:'8个',grams:240}]},
    { name:'油条',calPer100g:386,category:'主食',carbs:42,protein:7,fat:20,servings:[{label:'半根',grams:35},{label:'1根',grams:70},{label:'2根',grams:140}]},
    { name:'烧饼',calPer100g:320,category:'主食',carbs:50,protein:8,fat:10,servings:[{label:'半个',grams:50},{label:'1个',grams:100}]},
    { name:'煎饼果子',calPer100g:233,category:'主食',carbs:28,protein:8,fat:10,servings:[{label:'半个',grams:100},{label:'1个',grams:200}]},
    { name:'肉夹馍',calPer100g:230,category:'主食',carbs:28,protein:12,fat:9,servings:[{label:'1个',grams:150},{label:'2个',grams:300}]},
    { name:'手抓饼',calPer100g:310,category:'主食',carbs:35,protein:7,fat:16,servings:[{label:'1个',grams:150}]},
    { name:'饭团',calPer100g:180,category:'主食',carbs:32,protein:5,fat:3,servings:[{label:'1个',grams:120},{label:'大饭团',grams:200}]},
    { name:'寿司',calPer100g:140,category:'主食',carbs:26,protein:5,fat:2,servings:[{label:'6个',grams:180},{label:'12个',grams:360}]},
    { name:'粽子',calPer100g:200,category:'主食',carbs:36,protein:6,fat:5,servings:[{label:'半个',grams:80},{label:'1个',grams:160}]},

    // --- 面包/快餐 ---
    { name:'吐司面包',calPer100g:280,category:'主食',carbs:50,protein:8,fat:4,servings:[{label:'1片',grams:40},{label:'2片',grams:80}]},
    { name:'全麦面包',calPer100g:250,category:'主食',carbs:46,protein:10,fat:3,servings:[{label:'1片',grams:40},{label:'2片',grams:80}]},
    { name:'牛角包',calPer100g:380,category:'主食',carbs:42,protein:8,fat:20,servings:[{label:'1个',grams:60}]},
    { name:'三明治',calPer100g:240,category:'主食',carbs:26,protein:12,fat:10,servings:[{label:'半个',grams:100},{label:'1个',grams:200}]},
    { name:'汉堡包',calPer100g:250,category:'快餐',carbs:21,protein:11,fat:13,servings:[{label:'1个',grams:200},{label:'双层',grams:300}]},
    { name:'鸡肉汉堡',calPer100g:240,category:'快餐',carbs:22,protein:14,fat:10,servings:[{label:'1个',grams:200}]},
    { name:'披萨',calPer100g:260,category:'快餐',carbs:30,protein:11,fat:10,servings:[{label:'1片',grams:120},{label:'2片',grams:240},{label:'3片',grams:360}]},
    { name:'薯条',calPer100g:312,category:'快餐',carbs:41,protein:3.5,fat:15,servings:[{label:'小份',grams:75},{label:'中份',grams:120},{label:'大份',grams:180}]},
    { name:'炸鸡块',calPer100g:280,category:'快餐',carbs:14,protein:16,fat:16,servings:[{label:'4块',grams:80},{label:'6块',grams:120}]},
    { name:'炸鸡排',calPer100g:250,category:'快餐',carbs:12,protein:20,fat:15,servings:[{label:'1块',grams:150}]},
    { name:'炸鸡腿',calPer100g:260,category:'快餐',carbs:10,protein:18,fat:18,servings:[{label:'1个',grams:120},{label:'2个',grams:240}]},
    { name:'炸鸡翅',calPer100g:280,category:'快餐',carbs:8,protein:20,fat:20,servings:[{label:'3个',grams:100},{label:'6个',grams:200}]},

    // --- 猪肉 ---
    { name:'猪肉(瘦)',calPer100g:143,category:'肉类',carbs:1,protein:20,fat:6,servings:[{label:'小份',grams:80},{label:'1份',grams:150}]},
    { name:'猪肉(五花)',calPer100g:340,category:'肉类',carbs:0,protein:14,fat:32,servings:[{label:'小份',grams:80},{label:'1份',grams:150}]},
    { name:'红烧肉',calPer100g:280,category:'肉类',carbs:6,protein:13,fat:23,servings:[{label:'小份',grams:100},{label:'1份',grams:200},{label:'大份',grams:300}]},
    { name:'回锅肉',calPer100g:230,category:'肉类',carbs:5,protein:15,fat:17,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'糖醋里脊',calPer100g:220,category:'肉类',carbs:20,protein:16,fat:9,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'鱼香肉丝',calPer100g:180,category:'肉类',carbs:8,protein:14,fat:11,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'锅包肉',calPer100g:240,category:'肉类',carbs:24,protein:12,fat:10,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'京酱肉丝',calPer100g:190,category:'肉类',carbs:12,protein:16,fat:9,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'叉烧',calPer100g:260,category:'肉类',carbs:10,protein:22,fat:14,servings:[{label:'小份',grams:80},{label:'1份',grams:150}]},
    { name:'腊肉',calPer100g:360,category:'肉类',carbs:3,protein:18,fat:30,servings:[{label:'几片',grams:50},{label:'小份',grams:100}]},
    { name:'香肠',calPer100g:350,category:'肉类',carbs:8,protein:16,fat:28,servings:[{label:'半根',grams:40},{label:'1根',grams:80}]},
    { name:'火腿肠',calPer100g:220,category:'肉类',carbs:10,protein:10,fat:15,servings:[{label:'1根',grams:60},{label:'2根',grams:120}]},
    { name:'培根',calPer100g:460,category:'肉类',carbs:1,protein:14,fat:44,servings:[{label:'2片',grams:30},{label:'4片',grams:60}]},
    { name:'红烧排骨',calPer100g:250,category:'肉类',carbs:5,protein:18,fat:18,servings:[{label:'小份',grams:150},{label:'1份',grams:300}]},
    { name:'糖醋排骨',calPer100g:270,category:'肉类',carbs:14,protein:18,fat:16,servings:[{label:'小份',grams:150},{label:'1份',grams:300}]},
    { name:'猪蹄',calPer100g:250,category:'肉类',carbs:1,protein:20,fat:18,servings:[{label:'半个',grams:150},{label:'1个',grams:300}]},

    // --- 牛羊肉 ---
    { name:'牛肉(瘦)',calPer100g:125,category:'肉类',carbs:0,protein:22,fat:4,servings:[{label:'小份',grams:100},{label:'1份',grams:200}]},
    { name:'牛排',calPer100g:200,category:'肉类',carbs:0,protein:28,fat:10,servings:[{label:'小份',grams:150},{label:'1份',grams:250}]},
    { name:'酱牛肉',calPer100g:180,category:'肉类',carbs:3,protein:30,fat:5,servings:[{label:'几片',grams:80},{label:'1份',grams:150}]},
    { name:'红烧牛肉',calPer100g:190,category:'肉类',carbs:5,protein:22,fat:9,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'土豆炖牛肉',calPer100g:160,category:'肉类',carbs:10,protein:15,fat:6,servings:[{label:'小份',grams:150},{label:'1份',grams:300}]},
    { name:'番茄牛腩',calPer100g:150,category:'肉类',carbs:6,protein:16,fat:6,servings:[{label:'小份',grams:150},{label:'1份',grams:300}]},
    { name:'肥牛',calPer100g:280,category:'肉类',carbs:0,protein:16,fat:24,servings:[{label:'几片',grams:80},{label:'1份',grams:150}]},
    { name:'羊肉',calPer100g:150,category:'肉类',carbs:0,protein:20,fat:8,servings:[{label:'小份',grams:100},{label:'1份',grams:200}]},
    { name:'羊肉串',calPer100g:200,category:'肉类',carbs:2,protein:20,fat:12,servings:[{label:'5串',grams:80},{label:'10串',grams:160}]},
    { name:'涮羊肉',calPer100g:180,category:'肉类',carbs:1,protein:18,fat:12,servings:[{label:'1盘',grams:200},{label:'2盘',grams:400}]},

    // --- 禽类 ---
    { name:'鸡胸肉',calPer100g:133,category:'肉类',carbs:0,protein:28,fat:2,servings:[{label:'半块',grams:80},{label:'1块',grams:150}]},
    { name:'鸡腿',calPer100g:180,category:'肉类',carbs:0,protein:20,fat:11,servings:[{label:'1个',grams:120},{label:'2个',grams:240}]},
    { name:'宫保鸡丁',calPer100g:185,category:'肉类',carbs:8,protein:18,fat:10,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'辣子鸡',calPer100g:210,category:'肉类',carbs:8,protein:20,fat:11,servings:[{label:'小份',grams:150},{label:'1份',grams:300}]},
    { name:'口水鸡',calPer100g:200,category:'肉类',carbs:3,protein:22,fat:12,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'白切鸡',calPer100g:170,category:'肉类',carbs:1,protein:24,fat:8,servings:[{label:'小份',grams:150},{label:'半只',grams:400}]},
    { name:'盐酥鸡',calPer100g:280,category:'肉类',carbs:16,protein:20,fat:14,servings:[{label:'小份',grams:100},{label:'1份',grams:200}]},
    { name:'烤鸡翅',calPer100g:240,category:'肉类',carbs:2,protein:22,fat:16,servings:[{label:'3个',grams:120},{label:'6个',grams:240}]},
    { name:'烤鸭',calPer100g:240,category:'肉类',carbs:2,protein:20,fat:17,servings:[{label:'小份',grams:150},{label:'半只',grams:400}]},
    { name:'北京烤鸭',calPer100g:260,category:'肉类',carbs:3,protein:18,fat:20,servings:[{label:'几片',grams:100},{label:'半只',grams:400}]},
    { name:'烧鸭',calPer100g:280,category:'肉类',carbs:1,protein:20,fat:22,servings:[{label:'小份',grams:150},{label:'半只',grams:400}]},
    { name:'鸭脖',calPer100g:220,category:'肉类',carbs:2,protein:18,fat:15,servings:[{label:'2根',grams:100},{label:'4根',grams:200}]},

    // --- 海鲜 ---
    { name:'三文鱼',calPer100g:208,category:'海鲜',carbs:0,protein:20,fat:14,servings:[{label:'几片',grams:80},{label:'1份',grams:150}]},
    { name:'虾',calPer100g:99,category:'海鲜',carbs:0,protein:21,fat:1,servings:[{label:'几只',grams:80},{label:'1份',grams:150},{label:'1盘',grams:300}]},
    { name:'小龙虾',calPer100g:90,category:'海鲜',carbs:0,protein:16,fat:2,servings:[{label:'小份',grams:200},{label:'1份',grams:500}]},
    { name:'蟹',calPer100g:95,category:'海鲜',carbs:1,protein:14,fat:3,servings:[{label:'1只',grams:200},{label:'2只',grams:400}]},
    { name:'鲈鱼',calPer100g:105,category:'海鲜',carbs:0,protein:19,fat:3,servings:[{label:'小条',grams:250},{label:'1条',grams:500}]},
    { name:'带鱼(煎)',calPer100g:180,category:'海鲜',carbs:2,protein:18,fat:11,servings:[{label:'小份',grams:100},{label:'1份',grams:200}]},
    { name:'鳕鱼',calPer100g:88,category:'海鲜',carbs:0,protein:20,fat:0.5,servings:[{label:'小份',grams:100},{label:'1份',grams:200}]},
    { name:'鱿鱼',calPer100g:92,category:'海鲜',carbs:1,protein:17,fat:2,servings:[{label:'小份',grams:100},{label:'1份',grams:200}]},
    { name:'蛤蜊',calPer100g:56,category:'海鲜',carbs:2,protein:8,fat:1,servings:[{label:'小份',grams:150},{label:'1份',grams:300}]},
    { name:'生蚝',calPer100g:70,category:'海鲜',carbs:4,protein:8,fat:1,servings:[{label:'3个',grams:150},{label:'6个',grams:300}]},
    { name:'扇贝',calPer100g:80,category:'海鲜',carbs:3,protein:12,fat:1,servings:[{label:'3个',grams:100},{label:'6个',grams:200}]},
    { name:'烤鱼',calPer100g:140,category:'海鲜',carbs:3,protein:18,fat:6,servings:[{label:'1条(小)',grams:400},{label:'1条(大)',grams:700}]},
    { name:'酸菜鱼',calPer100g:110,category:'海鲜',carbs:2,protein:14,fat:5,servings:[{label:'小份',grams:300},{label:'1份',grams:500}]},
    { name:'水煮鱼',calPer100g:150,category:'海鲜',carbs:3,protein:16,fat:8,servings:[{label:'小份',grams:300},{label:'1份',grams:500}]},
    { name:'鱼丸',calPer100g:110,category:'海鲜',carbs:8,protein:12,fat:3,servings:[{label:'4个',grams:80},{label:'8个',grams:160}]},

    // --- 蛋奶豆制品 ---
    { name:'煮鸡蛋',calPer100g:150,category:'蛋奶',carbs:1,protein:13,fat:10,servings:[{label:'1个',grams:50},{label:'2个',grams:100}]},
    { name:'炒鸡蛋',calPer100g:180,category:'蛋奶',carbs:2,protein:12,fat:14,servings:[{label:'小份(1个蛋)',grams:70},{label:'1份(2个蛋)',grams:140}]},
    { name:'荷包蛋',calPer100g:200,category:'蛋奶',carbs:1,protein:13,fat:16,servings:[{label:'1个',grams:50},{label:'2个',grams:100}]},
    { name:'茶叶蛋',calPer100g:160,category:'蛋奶',carbs:2,protein:13,fat:10,servings:[{label:'1个',grams:50},{label:'2个',grams:100}]},
    { name:'西红柿炒蛋',calPer100g:120,category:'蛋奶',carbs:5,protein:7,fat:8,servings:[{label:'小份',grams:150},{label:'1份',grams:250},{label:'大份',grams:400}]},
    { name:'蒸蛋羹',calPer100g:65,category:'蛋奶',carbs:2,protein:7,fat:4,servings:[{label:'小碗',grams:150},{label:'1碗',grams:250}]},
    { name:'韭菜炒蛋',calPer100g:130,category:'蛋奶',carbs:4,protein:8,fat:9,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'皮蛋',calPer100g:170,category:'蛋奶',carbs:1,protein:14,fat:12,servings:[{label:'半个',grams:30},{label:'1个',grams:60}]},
    { name:'咸鸭蛋',calPer100g:190,category:'蛋奶',carbs:2,protein:13,fat:14,servings:[{label:'半个',grams:35},{label:'1个',grams:70}]},
    { name:'豆腐',calPer100g:60,category:'蛋奶',carbs:2.5,protein:6,fat:3,servings:[{label:'小份',grams:150},{label:'1份',grams:300}]},
    { name:'麻婆豆腐',calPer100g:110,category:'蛋奶',carbs:5,protein:8,fat:7,servings:[{label:'小份',grams:150},{label:'1份',grams:300}]},
    { name:'家常豆腐',calPer100g:130,category:'蛋奶',carbs:6,protein:8,fat:9,servings:[{label:'小份',grams:150},{label:'1份',grams:300}]},
    { name:'豆腐脑',calPer100g:40,category:'蛋奶',carbs:2,protein:3,fat:1.5,servings:[{label:'小碗',grams:200},{label:'1碗',grams:350}]},
    { name:'豆浆(甜)',calPer100g:35,category:'蛋奶',carbs:5,protein:2,fat:0.8,servings:[{label:'1杯',grams:350}]},
    { name:'牛奶',calPer100g:60,category:'蛋奶',carbs:5,protein:3,fat:3,servings:[{label:'小杯',grams:150},{label:'1杯',grams:250},{label:'大杯',grams:400}]},
    { name:'酸奶',calPer100g:80,category:'蛋奶',carbs:11,protein:3.5,fat:2.5,servings:[{label:'小杯',grams:100},{label:'1杯',grams:200}]},
    { name:'奶酪',calPer100g:330,category:'蛋奶',carbs:1,protein:25,fat:25,servings:[{label:'1片',grams:20},{label:'2片',grams:40}]},
    { name:'腐竹',calPer100g:460,category:'蛋奶',carbs:20,protein:45,fat:20,servings:[{label:'几根',grams:30},{label:'小份',grams:80}]},
    { name:'豆腐干',calPer100g:140,category:'蛋奶',carbs:5,protein:16,fat:6,servings:[{label:'几片',grams:50},{label:'小份',grams:100}]},

    // --- 蔬菜 ---
    { name:'炒青菜',calPer100g:50,category:'蔬菜',carbs:4,protein:2,fat:2.5,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'炒西兰花',calPer100g:45,category:'蔬菜',carbs:5,protein:3,fat:1,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'炒菠菜',calPer100g:45,category:'蔬菜',carbs:3,protein:3,fat:2,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'蚝油生菜',calPer100g:55,category:'蔬菜',carbs:5,protein:2,fat:3,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'炒土豆丝',calPer100g:110,category:'蔬菜',carbs:20,protein:2,fat:3,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'酸辣土豆丝',calPer100g:115,category:'蔬菜',carbs:20,protein:2,fat:4,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'红烧茄子',calPer100g:120,category:'蔬菜',carbs:12,protein:2,fat:8,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'鱼香茄子',calPer100g:130,category:'蔬菜',carbs:12,protein:3,fat:9,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'地三鲜',calPer100g:130,category:'蔬菜',carbs:14,protein:3,fat:8,servings:[{label:'小份',grams:150},{label:'1份',grams:300}]},
    { name:'干煸四季豆',calPer100g:120,category:'蔬菜',carbs:10,protein:4,fat:7,servings:[{label:'小份',grams:100},{label:'1份',grams:200}]},
    { name:'炒豆芽',calPer100g:40,category:'蔬菜',carbs:4,protein:3,fat:1,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'醋溜白菜',calPer100g:50,category:'蔬菜',carbs:5,protein:2,fat:2,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'手撕包菜',calPer100g:65,category:'蔬菜',carbs:6,protein:2,fat:4,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'苦瓜炒蛋',calPer100g:90,category:'蔬菜',carbs:4,protein:6,fat:5,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'干锅花菜',calPer100g:100,category:'蔬菜',carbs:6,protein:3,fat:7,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'香菇油菜',calPer100g:50,category:'蔬菜',carbs:4,protein:3,fat:2,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'金针菇',calPer100g:32,category:'蔬菜',carbs:5,protein:2.5,fat:0.3,servings:[{label:'小份',grams:80},{label:'1份',grams:150}]},

    // --- 凉菜 ---
    { name:'凉拌黄瓜',calPer100g:25,category:'蔬菜',carbs:4,protein:0.8,fat:0.5,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'拍黄瓜',calPer100g:30,category:'蔬菜',carbs:4,protein:1,fat:1,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'凉拌西红柿',calPer100g:35,category:'蔬菜',carbs:7,protein:0.5,fat:0.2,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'凉拌木耳',calPer100g:60,category:'蔬菜',carbs:8,protein:3,fat:1,servings:[{label:'小份',grams:80},{label:'1份',grams:150}]},
    { name:'凉拌海带丝',calPer100g:40,category:'蔬菜',carbs:6,protein:2,fat:0.5,servings:[{label:'小份',grams:80},{label:'1份',grams:150}]},
    { name:'皮蛋豆腐',calPer100g:90,category:'蔬菜',carbs:3,protein:7,fat:5,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'泡菜',calPer100g:25,category:'蔬菜',carbs:4,protein:1,fat:0.2,servings:[{label:'小碟',grams:50},{label:'1碟',grams:100}]},
    { name:'沙拉(无酱)',calPer100g:25,category:'蔬菜',carbs:4,protein:1.5,fat:0.2,servings:[{label:'小份',grams:100},{label:'1份',grams:200}]},
    { name:'凯撒沙拉',calPer100g:140,category:'蔬菜',carbs:6,protein:5,fat:10,servings:[{label:'小份',grams:150},{label:'1份',grams:250}]},

    // --- 汤类 ---
    { name:'番茄蛋汤',calPer100g:25,category:'汤类',carbs:2,protein:1.5,fat:1,servings:[{label:'小碗',grams:200},{label:'1碗',grams:350}]},
    { name:'紫菜蛋花汤',calPer100g:20,category:'汤类',carbs:2,protein:2,fat:0.5,servings:[{label:'小碗',grams:200},{label:'1碗',grams:350}]},
    { name:'酸辣汤',calPer100g:35,category:'汤类',carbs:4,protein:2,fat:1.5,servings:[{label:'小碗',grams:200},{label:'1碗',grams:350}]},
    { name:'鸡汤',calPer100g:40,category:'汤类',carbs:1,protein:5,fat:2,servings:[{label:'小碗',grams:200},{label:'1碗',grams:350}]},
    { name:'排骨汤',calPer100g:50,category:'汤类',carbs:1,protein:5,fat:3,servings:[{label:'小碗',grams:200},{label:'1碗',grams:350}]},
    { name:'玉米排骨汤',calPer100g:60,category:'汤类',carbs:4,protein:4,fat:3,servings:[{label:'小碗',grams:200},{label:'1碗',grams:350}]},
    { name:'冬瓜汤',calPer100g:18,category:'汤类',carbs:2,protein:1,fat:0.3,servings:[{label:'小碗',grams:200},{label:'1碗',grams:350}]},
    { name:'味噌汤',calPer100g:23,category:'汤类',carbs:2,protein:2,fat:0.5,servings:[{label:'小碗',grams:180},{label:'1碗',grams:300}]},
    { name:'西湖牛肉羹',calPer100g:40,category:'汤类',carbs:3,protein:4,fat:1.5,servings:[{label:'小碗',grams:200},{label:'1碗',grams:350}]},

    // --- 火锅/麻辣烫 ---
    { name:'麻辣烫',calPer100g:90,category:'快餐',carbs:8,protein:5,fat:4,servings:[{label:'小份',grams:400},{label:'1份',grams:600},{label:'大份',grams:800}]},
    { name:'麻辣香锅',calPer100g:140,category:'快餐',carbs:10,protein:8,fat:8,servings:[{label:'小份',grams:300},{label:'1份',grams:500}]},
    { name:'冒菜',calPer100g:100,category:'快餐',carbs:8,protein:6,fat:5,servings:[{label:'小份',grams:350},{label:'1份',grams:500}]},
    { name:'火锅(清汤)',calPer100g:80,category:'快餐',carbs:4,protein:6,fat:4,servings:[{label:'1人份',grams:500},{label:'2人份',grams:1000}]},
    { name:'火锅(麻辣)',calPer100g:140,category:'快餐',carbs:6,protein:8,fat:8,servings:[{label:'1人份',grams:500}]},
    { name:'烧烤',calPer100g:200,category:'快餐',carbs:6,protein:18,fat:13,servings:[{label:'几串',grams:150},{label:'1人份',grams:350}]},
    { name:'关东煮',calPer100g:55,category:'快餐',carbs:5,protein:4,fat:2,servings:[{label:'4串',grams:200},{label:'8串',grams:400}]},

    // --- 小吃 ---
    { name:'凉皮',calPer100g:100,category:'快餐',carbs:18,protein:3,fat:2,servings:[{label:'小份',grams:250},{label:'1份',grams:400}]},
    { name:'烤冷面',calPer100g:170,category:'快餐',carbs:24,protein:6,fat:6,servings:[{label:'1份',grams:200}]},
    { name:'章鱼小丸子',calPer100g:180,category:'快餐',carbs:22,protein:6,fat:8,servings:[{label:'4个',grams:120},{label:'8个',grams:240}]},
    { name:'臭豆腐',calPer100g:130,category:'快餐',carbs:8,protein:8,fat:8,servings:[{label:'小份',grams:120},{label:'1份',grams:200}]},
    { name:'烤红薯',calPer100g:90,category:'快餐',carbs:20,protein:1.5,fat:0.2,servings:[{label:'小个',grams:150},{label:'中个',grams:250},{label:'大个',grams:400}]},
    { name:'肠粉',calPer100g:110,category:'快餐',carbs:16,protein:4,fat:3,servings:[{label:'1份',grams:250},{label:'加蛋加肉',grams:350}]},
    { name:'煎饼',calPer100g:220,category:'快餐',carbs:30,protein:8,fat:8,servings:[{label:'1张',grams:150}]},
    { name:'鸡蛋灌饼',calPer100g:240,category:'快餐',carbs:22,protein:10,fat:12,servings:[{label:'1个',grams:180}]},

    // --- 零食 ---
    { name:'薯片',calPer100g:530,category:'零食',carbs:52,protein:6,fat:33,servings:[{label:'小袋',grams:30},{label:'中袋',grams:60},{label:'大袋',grams:100}]},
    { name:'巧克力',calPer100g:550,category:'零食',carbs:55,protein:7,fat:33,servings:[{label:'2小块',grams:20},{label:'1条',grams:50}]},
    { name:'饼干',calPer100g:450,category:'零食',carbs:65,protein:7,fat:18,servings:[{label:'3片',grams:30},{label:'6片',grams:60}]},
    { name:'奥利奥',calPer100g:490,category:'零食',carbs:68,protein:5,fat:22,servings:[{label:'3片',grams:30},{label:'6片',grams:60}]},
    { name:'蛋挞',calPer100g:300,category:'零食',carbs:28,protein:6,fat:17,servings:[{label:'1个',grams:60},{label:'2个',grams:120}]},
    { name:'蛋黄酥',calPer100g:380,category:'零食',carbs:38,protein:8,fat:21,servings:[{label:'半个',grams:35},{label:'1个',grams:70}]},
    { name:'月饼',calPer100g:420,category:'零食',carbs:55,protein:7,fat:18,servings:[{label:'半个',grams:50},{label:'1个',grams:100}]},
    { name:'蛋糕',calPer100g:370,category:'零食',carbs:40,protein:5,fat:20,servings:[{label:'1小块',grams:80},{label:'1块',grams:150}]},
    { name:'甜甜圈',calPer100g:420,category:'零食',carbs:48,protein:5,fat:23,servings:[{label:'1个',grams:70}]},
    { name:'曲奇',calPer100g:500,category:'零食',carbs:60,protein:6,fat:26,servings:[{label:'2块',grams:30},{label:'4块',grams:60}]},
    { name:'冰淇淋',calPer100g:200,category:'零食',carbs:24,protein:3,fat:10,servings:[{label:'1球',grams:80},{label:'2球',grams:160},{label:'大杯',grams:250}]},
    { name:'布丁',calPer100g:120,category:'零食',carbs:18,protein:3,fat:4,servings:[{label:'1个',grams:100}]},
    { name:'坚果',calPer100g:580,category:'零食',carbs:18,protein:18,fat:48,servings:[{label:'1小把',grams:25},{label:'1把',grams:50}]},
    { name:'核桃',calPer100g:650,category:'零食',carbs:14,protein:15,fat:60,servings:[{label:'2个',grams:20},{label:'1把',grams:40}]},
    { name:'花生',calPer100g:570,category:'零食',carbs:16,protein:26,fat:46,servings:[{label:'1小把',grams:25},{label:'1把',grams:50}]},
    { name:'瓜子',calPer100g:580,category:'零食',carbs:16,protein:23,fat:47,servings:[{label:'1小把',grams:20},{label:'1把',grams:40}]},
    { name:'红枣',calPer100g:270,category:'零食',carbs:63,protein:3,fat:0.5,servings:[{label:'3颗',grams:30},{label:'6颗',grams:60}]},
    { name:'牛肉干',calPer100g:320,category:'零食',carbs:12,protein:45,fat:8,servings:[{label:'几片',grams:30},{label:'1袋',grams:80}]},
    { name:'猪肉脯',calPer100g:350,category:'零食',carbs:15,protein:30,fat:18,servings:[{label:'2片',grams:40},{label:'1袋',grams:100}]},
    { name:'辣条',calPer100g:420,category:'零食',carbs:40,protein:8,fat:25,servings:[{label:'1小包',grams:30},{label:'1大包',grams:80}]},
    { name:'海苔',calPer100g:350,category:'零食',carbs:40,protein:30,fat:10,servings:[{label:'几片',grams:10},{label:'1袋',grams:30}]},
    { name:'糖果',calPer100g:390,category:'零食',carbs:98,protein:0,fat:0,servings:[{label:'1颗',grams:5},{label:'几颗',grams:20}]},

    // --- 水果 ---
    { name:'苹果',calPer100g:52,category:'水果',carbs:13,protein:0.3,fat:0.2,servings:[{label:'半个',grams:90},{label:'1个',grams:180},{label:'大苹果',grams:280}]},
    { name:'香蕉',calPer100g:89,category:'水果',carbs:22,protein:1,fat:0.3,servings:[{label:'半根',grams:55},{label:'1根',grams:110},{label:'2根',grams:220}]},
    { name:'橙子',calPer100g:47,category:'水果',carbs:11,protein:0.8,fat:0.1,servings:[{label:'半个',grams:100},{label:'1个',grams:200}]},
    { name:'橘子',calPer100g:44,category:'水果',carbs:10,protein:0.8,fat:0.1,servings:[{label:'1个',grams:80},{label:'2个',grams:160}]},
    { name:'葡萄',calPer100g:67,category:'水果',carbs:16,protein:0.6,fat:0.3,servings:[{label:'1小串',grams:150},{label:'1串',grams:300}]},
    { name:'西瓜',calPer100g:30,category:'水果',carbs:7,protein:0.6,fat:0.1,servings:[{label:'1片',grams:250},{label:'2片',grams:500}]},
    { name:'草莓',calPer100g:32,category:'水果',carbs:7,protein:0.7,fat:0.3,servings:[{label:'5颗',grams:100},{label:'10颗',grams:200},{label:'1盒',grams:300}]},
    { name:'蓝莓',calPer100g:57,category:'水果',carbs:14,protein:0.7,fat:0.3,servings:[{label:'1小盒',grams:100},{label:'1盒',grams:200}]},
    { name:'猕猴桃',calPer100g:61,category:'水果',carbs:14,protein:1,fat:0.5,servings:[{label:'1个',grams:80},{label:'2个',grams:160}]},
    { name:'芒果',calPer100g:60,category:'水果',carbs:15,protein:0.8,fat:0.3,servings:[{label:'半个',grams:100},{label:'1个',grams:200}]},
    { name:'梨',calPer100g:50,category:'水果',carbs:13,protein:0.3,fat:0.1,servings:[{label:'半个',grams:100},{label:'1个',grams:200}]},
    { name:'桃子',calPer100g:39,category:'水果',carbs:9,protein:0.9,fat:0.2,servings:[{label:'半个',grams:100},{label:'1个',grams:200}]},
    { name:'火龙果',calPer100g:55,category:'水果',carbs:13,protein:1,fat:0.3,servings:[{label:'半个',grams:200},{label:'1个',grams:400}]},
    { name:'榴莲',calPer100g:147,category:'水果',carbs:27,protein:1.5,fat:5,servings:[{label:'1瓣',grams:100},{label:'2瓣',grams:200}]},
    { name:'荔枝',calPer100g:66,category:'水果',carbs:16,protein:0.8,fat:0.4,servings:[{label:'5颗',grams:100},{label:'10颗',grams:200}]},
    { name:'牛油果',calPer100g:160,category:'水果',carbs:9,protein:2,fat:15,servings:[{label:'半个',grams:70},{label:'1个',grams:140}]},

    // --- 饮品 ---
    { name:'可乐',calPer100g:42,category:'饮品',carbs:11,protein:0,fat:0,servings:[{label:'1罐',grams:330},{label:'1瓶',grams:500}]},
    { name:'雪碧',calPer100g:42,category:'饮品',carbs:11,protein:0,fat:0,servings:[{label:'1罐',grams:330},{label:'1瓶',grams:500}]},
    { name:'零度可乐',calPer100g:0.3,category:'饮品',carbs:0,protein:0,fat:0,servings:[{label:'1罐',grams:330}]},
    { name:'橙汁',calPer100g:45,category:'饮品',carbs:10,protein:0.6,fat:0.1,servings:[{label:'小杯',grams:200},{label:'1杯',grams:350}]},
    { name:'奶茶',calPer100g:65,category:'饮品',carbs:10,protein:1,fat:2,servings:[{label:'中杯',grams:400},{label:'大杯',grams:600}]},
    { name:'珍珠奶茶',calPer100g:80,category:'饮品',carbs:14,protein:1,fat:2,servings:[{label:'中杯',grams:450},{label:'大杯',grams:650}]},
    { name:'奶盖茶',calPer100g:90,category:'饮品',carbs:8,protein:1,fat:6,servings:[{label:'中杯',grams:400},{label:'大杯',grams:600}]},
    { name:'果茶',calPer100g:45,category:'饮品',carbs:11,protein:0.2,fat:0.1,servings:[{label:'中杯',grams:450},{label:'大杯',grams:650}]},
    { name:'绿茶',calPer100g:0,category:'饮品',carbs:0,protein:0,fat:0,servings:[{label:'1杯',grams:300}]},
    { name:'黑咖啡',calPer100g:2,category:'饮品',carbs:0,protein:0.1,fat:0,servings:[{label:'小杯',grams:200},{label:'中杯',grams:350},{label:'大杯',grams:500}]},
    { name:'拿铁',calPer100g:50,category:'饮品',carbs:4,protein:3,fat:2.5,servings:[{label:'中杯',grams:350},{label:'大杯',grams:500}]},
    { name:'卡布奇诺',calPer100g:40,category:'饮品',carbs:4,protein:2.5,fat:1.5,servings:[{label:'中杯',grams:350}]},
    { name:'摩卡',calPer100g:70,category:'饮品',carbs:10,protein:2.5,fat:2.5,servings:[{label:'中杯',grams:350}]},
    { name:'星冰乐',calPer100g:100,category:'饮品',carbs:18,protein:2,fat:3,servings:[{label:'中杯',grams:350}]},
    { name:'啤酒',calPer100g:43,category:'饮品',carbs:3.5,protein:0.5,fat:0,servings:[{label:'1罐',grams:330},{label:'1大瓶',grams:500},{label:'1扎',grams:1000}]},
    { name:'白酒',calPer100g:250,category:'饮品',carbs:0,protein:0,fat:0,servings:[{label:'1小杯',grams:30},{label:'1两',grams:50},{label:'2两',grams:100}]},
    { name:'红酒',calPer100g:80,category:'饮品',carbs:2.5,protein:0.1,fat:0,servings:[{label:'1杯',grams:150},{label:'半瓶',grams:375}]},
    { name:'运动饮料',calPer100g:25,category:'饮品',carbs:6,protein:0,fat:0,servings:[{label:'1瓶',grams:500}]},
    { name:'柠檬水',calPer100g:6,category:'饮品',carbs:1.5,protein:0,fat:0,servings:[{label:'1杯',grams:350},{label:'1大杯',grams:600}]},
];

// ============================================================
// 应用状态管理
// ============================================================
const STORAGE_KEY = 'calorie_app_v3';

let state = {
    currentUser: null,
    profiles: {},      // { userId: { id, name, height, weight, age, gender, target, createdAt } }
    foodLogs: {},      // { userId: { date, foods: [...] } }
    activityLogs: {},  // { userId: { date, activityLevel, exerciseType, exerciseMin } }
};

function getToday() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

function loadState() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        try {
            const data = JSON.parse(saved);
            state.profiles = data.profiles || {};
            state.currentUser = data.currentUser || null;
            state.foodLogs = data.foodLogs || {};
            state.activityLogs = data.activityLogs || {};
        } catch(e) {
            // 初始化空状态
        }
    }
    // 确保有默认用户
    if (Object.keys(state.profiles).length === 0) {
        const id = 'u_' + Date.now();
        state.profiles[id] = { id, name: '我', height: 170, weight: 65, age: 25, gender: 'male', target: 2000, createdAt: Date.now() };
        state.currentUser = id;
    }
    if (!state.currentUser || !state.profiles[state.currentUser]) {
        state.currentUser = Object.keys(state.profiles)[0];
    }
    saveState();
}

function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
        profiles: state.profiles,
        currentUser: state.currentUser,
        foodLogs: state.foodLogs,
        activityLogs: state.activityLogs,
    }));
}

function getProfile() { return state.profiles[state.currentUser]; }

function getFoodLog() {
    const uid = state.currentUser;
    if (!state.foodLogs[uid]) state.foodLogs[uid] = { date: getToday(), foods: [] };
    if (state.foodLogs[uid].date !== getToday()) {
        state.foodLogs[uid] = { date: getToday(), foods: [] };
    }
    return state.foodLogs[uid];
}

function getActivityLog() {
    const uid = state.currentUser;
    if (!state.activityLogs[uid]) state.activityLogs[uid] = { date: getToday(), activityLevel: 'sedentary', exerciseType: 'none', exerciseMin: 0 };
    if (state.activityLogs[uid].date !== getToday()) {
        state.activityLogs[uid] = { date: getToday(), activityLevel: 'sedentary', exerciseType: 'none', exerciseMin: 0 };
    }
    return state.activityLogs[uid];
}

// ============================================================
// BMR / TDEE 计算 (Mifflin-St Jeor)
// ============================================================
function calcBMR(profile) {
    if (!profile) return 0;
    const { height, weight, age, gender } = profile;
    if (!height || !weight || !age) return 0;
    const base = 10 * weight + 6.25 * height - 5 * age;
    return Math.round(gender === 'male' ? base + 5 : base - 161);
}

function calcTDEE(profile, activityLevel) {
    const bmr = calcBMR(profile);
    const factors = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, very_active: 1.9 };
    return Math.round(bmr * (factors[activityLevel] || 1.2));
}

function calcExerciseCal(profile, exerciseType, exerciseMin) {
    if (!profile || exerciseType === 'none' || !exerciseMin) return 0;
    const weight = profile.weight || 65;
    const metMap = { walk: 4, run: 9, gym: 5, swim: 7, bike: 6, yoga: 3, hiit: 12 };
    const met = metMap[exerciseType] || 4;
    return Math.round(met * weight * (exerciseMin / 60));
}

// ============================================================
// 页面导航
// ============================================================
function switchPage(pageName) {
    document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
    document.getElementById('page-' + pageName).style.display = 'block';
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    document.querySelector(`.nav-item[data-page="${pageName}"]`).classList.add('active');

    if (pageName === 'profile') renderProfilePage();
    else if (pageName === 'food') renderFoodPage();
    else if (pageName === 'activity') renderActivityPage();
    else if (pageName === 'trend') renderTrendPage();
}

// ============================================================
// 页面1：个人资料
// ============================================================
function renderProfilePage() {
    const profile = getProfile();
    if (!profile) return;

    // 用户选择
    const select = document.getElementById('userSelect');
    select.innerHTML = Object.values(state.profiles).map(p =>
        `<option value="${p.id}" ${p.id === state.currentUser ? 'selected' : ''}>${esc(p.name)}</option>`
    ).join('');
    document.getElementById('deleteUserBtn').style.display = Object.keys(state.profiles).length > 1 ? 'flex' : 'none';

    // 表单
    document.getElementById('profileName').value = profile.name || '';
    document.getElementById('profileGender').value = profile.gender || 'male';
    document.getElementById('profileHeight').value = profile.height || '';
    document.getElementById('profileWeight').value = profile.weight || '';
    document.getElementById('profileAge').value = profile.age || '';
    document.getElementById('profileTarget').value = profile.target || 2000;

    // BMR/TDEE 卡片
    renderBMRCard(profile);
}

function renderBMRCard(profile) {
    const bmr = calcBMR(profile);
    if (bmr > 0) {
        const actLog = getActivityLog();
        const tdee = calcTDEE(profile, actLog.activityLevel);
        document.getElementById('bmrCard').style.display = 'block';
        document.getElementById('bmrValue').textContent = bmr;
        document.getElementById('tdeeValue').textContent = tdee;
    } else {
        document.getElementById('bmrCard').style.display = 'none';
    }
}

// ============================================================
// 页面2：饮食记录
// ============================================================
let selectedFood = null, selectedServing = null;

function renderFoodPage() {
    const profile = getProfile();
    const log = getFoodLog();
    const today = getToday();
    const d = new Date();
    const wd = ['日','一','二','三','四','五','六'];
    document.getElementById('foodDateDisplay').textContent =
        `${d.getFullYear()}年${d.getMonth()+1}月${d.getDate()}日 星期${wd[d.getDay()]}`;

    // 热量总览
    const total = Math.round(log.foods.reduce((s,f) => s + Math.round(f.calPer100g * f.grams / 100), 0));
    const target = profile ? profile.target : 2000;
    document.getElementById('calorieCurrent').textContent = total;
    document.getElementById('calorieTarget').textContent = `/ ${target} 目标`;

    const mealTypes = ['breakfast','lunch','dinner','snack'];
    const mealIds = ['breakfastCal','lunchCal','dinnerCal','snackCal'];
    mealTypes.forEach((mt, i) => {
        const cal = Math.round(log.foods.filter(f => f.mealType === mt).reduce((s,f) => s + Math.round(f.calPer100g * f.grams / 100), 0));
        document.getElementById(mealIds[i]).textContent = `${cal} 千卡`;
    });

    // 环形进度
    const circ = 2 * Math.PI * 52;
    const ratio = Math.min(total / target, 1.5);
    const ring = document.getElementById('ringProgress');
    ring.style.strokeDasharray = circ;
    ring.style.strokeDashoffset = circ - (ratio * circ);
    if (total > target) { ring.classList.add('over-target'); ring.style.stroke = '#EF4444'; }
    else if (total / target > 0.85) { ring.classList.remove('over-target'); ring.style.stroke = '#F59E0B'; }
    else { ring.classList.remove('over-target'); ring.style.stroke = '#4F46E5'; }

    // 食物列表
    renderFoodList(log);

    // 营养分析
    renderNutrition(log);
}

function renderFoodList(log) {
    const list = document.getElementById('foodList');
    document.getElementById('foodCount').textContent = log.foods.length;
    if (log.foods.length === 0) {
        list.innerHTML = '<div class="empty-state-sm">🥗 还没有记录今天的食物</div>';
        return;
    }
    const sorted = [...log.foods].reverse();
    const mealMap = {
        breakfast:{label:'早餐',cls:'meal-tag-breakfast'}, lunch:{label:'午餐',cls:'meal-tag-lunch'},
        dinner:{label:'晚餐',cls:'meal-tag-dinner'}, snack:{label:'加餐',cls:'meal-tag-snack'},
    };
    list.innerHTML = sorted.map(f => {
        const m = mealMap[f.mealType] || mealMap.snack;
        const cal = Math.round(f.calPer100g * f.grams / 100);
        return `<div class="food-item" data-id="${f.id}">
            <span class="food-item-meal-tag ${m.cls}">${m.label}</span>
            <span class="food-item-name">${esc(f.foodName)}</span>
            <span class="food-item-detail"><span style="font-size:10px;color:#94A3B8;">${esc(f.servingLabel||f.grams+'g')}</span><br><strong>${cal}</strong> 千卡</span>
            <button class="food-item-delete" data-id="${f.id}" title="删除">✕</button>
        </div>`;
    }).join('');
    list.querySelectorAll('.food-item-delete').forEach(btn => {
        btn.addEventListener('click', function() {
            const log = getFoodLog();
            log.foods = log.foods.filter(f => f.id !== parseInt(this.dataset.id));
            saveState();
            renderFoodPage();
            renderTrendPage();
        });
    });
}

function renderNutrition(log) {
    const card = document.getElementById('nutritionCard');
    if (log.foods.length === 0) { card.style.display = 'none'; return; }
    card.style.display = 'block';
    const tot = log.foods.reduce((t,f) => { t.carbs+=f.carbs; t.protein+=f.protein; t.fat+=f.fat; return t; }, {carbs:0,protein:0,fat:0});
    const profile = getProfile();
    const ratio = (profile ? profile.target : 2000) / 2000;
    document.getElementById('carbValue').textContent = `~${Math.round(tot.carbs)}g`;
    document.getElementById('proteinValue').textContent = `~${Math.round(tot.protein)}g`;
    document.getElementById('fatValue').textContent = `~${Math.round(tot.fat)}g`;
    document.getElementById('carbBar').style.width = `${Math.min((tot.carbs/(260*ratio))*100,100)}%`;
    document.getElementById('proteinBar').style.width = `${Math.min((tot.protein/(60*ratio))*100,100)}%`;
    document.getElementById('fatBar').style.width = `${Math.min((tot.fat/(55*ratio))*100,100)}%`;
}

// ============================================================
// 页面3：运动记录
// ============================================================
function renderActivityPage() {
    const d = new Date();
    const wd = ['日','一','二','三','四','五','六'];
    document.getElementById('activityDateDisplay').textContent =
        `${d.getFullYear()}年${d.getMonth()+1}月${d.getDate()}日 星期${wd[d.getDay()]}`;

    const actLog = getActivityLog();
    // 活动水平
    document.querySelectorAll('#activityLevelOptions .activity-card').forEach(card => {
        card.classList.toggle('selected', card.dataset.level === actLog.activityLevel);
    });
    // 运动
    document.querySelectorAll('#exerciseChips .exercise-chip').forEach(chip => {
        const match = chip.dataset.exercise === actLog.exerciseType && parseInt(chip.dataset.min) === actLog.exerciseMin;
        chip.classList.toggle('selected', match);
    });
    renderBalanceCard();
}

function renderBalanceCard() {
    const profile = getProfile();
    const log = getFoodLog();
    const actLog = getActivityLog();
    if (!profile) return;

    const intake = Math.round(log.foods.reduce((s,f) => s + Math.round(f.calPer100g * f.grams / 100), 0));
    const tdee = calcTDEE(profile, actLog.activityLevel);
    const exerciseCal = calcExerciseCal(profile, actLog.exerciseType, actLog.exerciseMin);
    const totalExpend = tdee + exerciseCal;
    const net = intake - totalExpend;

    document.getElementById('balanceIntake').textContent = intake;
    document.getElementById('balanceTdee').textContent = totalExpend;
    document.getElementById('balanceNet').textContent = Math.abs(net);
    document.getElementById('balanceNetLabel').innerHTML = (net >= 0 ? '盈余' : '缺口') + '<br><small>千卡</small>';
    document.getElementById('balanceNet').style.color = net > 0 ? 'var(--danger)' : net < 0 ? 'var(--success)' : 'var(--text)';

    const msg = document.getElementById('balanceMessage');
    if (net < -500) { msg.textContent = '🔥 热量缺口较大，正在快速减脂中'; msg.className = 'balance-message balance-deficit'; }
    else if (net < -100) { msg.textContent = '👍 轻微热量缺口，温和减脂中'; msg.className = 'balance-message balance-deficit'; }
    else if (net > 500) { msg.textContent = '📈 热量盈余较大，正在增重/增肌中'; msg.className = 'balance-message balance-surplus'; }
    else if (net > 100) { msg.textContent = '📈 轻微热量盈余，适合增肌'; msg.className = 'balance-message balance-surplus'; }
    else { msg.textContent = '⚖️ 热量基本平衡，体重将保持稳定'; msg.className = 'balance-message balance-balanced'; }
}

// ============================================================
// 页面4：趋势预测
// ============================================================
function renderTrendPage() {
    const profile = getProfile();
    const log = getFoodLog();
    const actLog = getActivityLog();
    if (!profile || !profile.weight) {
        document.getElementById('trendCurrentWeight').textContent = '请先完善资料';
        return;
    }

    const intake = Math.round(log.foods.reduce((s,f) => s + Math.round(f.calPer100g * f.grams / 100), 0));
    const tdee = calcTDEE(profile, actLog.activityLevel);
    const exerciseCal = calcExerciseCal(profile, actLog.exerciseType, actLog.exerciseMin);
    const net = intake - tdee - exerciseCal;

    const currentWeight = profile.weight;
    document.getElementById('trendCurrentWeight').textContent = currentWeight + ' kg';
    document.getElementById('trendDailyDiff').textContent = net + ' 千卡';
    document.getElementById('trendDailyDiff').style.color = net > 0 ? 'var(--danger)' : net < 0 ? 'var(--success)' : 'var(--text)';
    document.getElementById('trendDirection').textContent = net < -50 ? '⬇️ 减重' : net > 50 ? '⬆️ 增重' : '➡️ 维持';

    // 预测体重变化 (1kg ≈ 7700 kcal)
    const dailyKg = net / 7700;
    const periods = [
        { id: 'proj1Week', changeId: 'proj1WeekChange', days: 7 },
        { id: 'proj2Week', changeId: 'proj2WeekChange', days: 14 },
        { id: 'proj1Month', changeId: 'proj1MonthChange', days: 30 },
        { id: 'proj3Month', changeId: 'proj3MonthChange', days: 90 },
    ];
    periods.forEach(p => {
        const change = dailyKg * p.days;
        const newWeight = currentWeight + change;
        document.getElementById(p.id).textContent = newWeight.toFixed(1) + ' kg';
        const el = document.getElementById(p.changeId);
        const absChange = Math.abs(change);
        if (absChange < 0.05) { el.textContent = '基本不变'; el.className = 'proj-change neutral'; }
        else if (change < 0) { el.textContent = `↓ ${absChange.toFixed(1)} kg`; el.className = 'proj-change negative'; }
        else { el.textContent = `↑ ${absChange.toFixed(1)} kg`; el.className = 'proj-change positive'; }
    });

    // 体重柱状图 (30天)
    renderWeightBars(currentWeight, dailyKg);

    // 建议
    renderAdvice(net, profile);
}

function renderWeightBars(currentWeight, dailyKg) {
    const chart = document.getElementById('weightBarChart');
    const weights = [];
    let w = currentWeight;
    for (let i = 0; i < 30; i++) {
        w += dailyKg;
        weights.push(w);
    }
    const allWeights = [currentWeight, ...weights];
    const minW = Math.min(...allWeights);
    const maxW = Math.max(...allWeights);
    const range = Math.max(maxW - minW, 1);

    chart.innerHTML = weights.map(w => {
        const heightPct = ((w - minW) / range) * 80 + 10;
        const cls = w < currentWeight ? 'loss' : w > currentWeight ? 'gain' : 'stable';
        return `<div class="weight-bar ${cls}" style="height:${heightPct}%" title="Day ${weights.indexOf(w)+1}: ${w.toFixed(1)}kg"></div>`;
    }).join('');

    document.getElementById('weightBarStart').textContent = `${currentWeight.toFixed(1)} kg (今天)`;
    document.getElementById('weightBarEnd').textContent = `${weights[29].toFixed(1)} kg (30天后)`;
}

function renderAdvice(net, profile) {
    const div = document.getElementById('adviceContent');
    let html = '';
    if (net < -500) {
        html = `<p>🔥 当前<strong>热量缺口较大</strong>（${net}千卡/天），预计每周减重约<strong>${Math.abs(net*7/7700).toFixed(2)}kg</strong>。</p>
        <p>⚠️ 缺口过大可能导致肌肉流失和新陈代谢下降，建议适当增加摄入，控制在300-500千卡缺口即可。</p>`;
    } else if (net < -100) {
        html = `<p>✅ 当前<strong>温和减脂模式</strong>（${net}千卡/天），预计每周减重约<strong>${Math.abs(net*7/7700).toFixed(2)}kg</strong>。</p>
        <p>💪 配合适量运动可以更好地保持肌肉，这是比较健康和可持续的节奏。</p>`;
    } else if (net > 500) {
        html = `<p>📈 当前<strong>热量盈余较大</strong>（+${net}千卡/天），预计每周增重约<strong>${(net*7/7700).toFixed(2)}kg</strong>。</p>
        <p>💡 如果目标是增肌，建议配合力量训练；如果不想增重过快，可以适当控制摄入。</p>`;
    } else if (net > 100) {
        html = `<p>👍 当前<strong>温和增肌模式</strong>（+${net}千卡/天），预计每周增重约<strong>${(net*7/7700).toFixed(2)}kg</strong>。</p>
        <p>🏋️ 配合规律力量训练效果更佳！</p>`;
    } else {
        html = `<p>⚖️ 当前热量<strong>基本平衡</strong>（${net}千卡/天），体重将维持在<strong>${profile.weight}kg</strong>左右。</p>
        <p>🎯 如果这是你的目标，保持现状即可！</p>`;
    }
    div.innerHTML = html;
}

// ============================================================
// 饮食页面：搜索 & 添加食物
// ============================================================
function searchFoods(query) {
    if (!query || !query.trim()) return [];
    const q = query.trim().toLowerCase();
    const matches = foodDatabase.filter(f => f.name.toLowerCase().includes(q) || f.category.includes(q));
    return matches.slice(0, 12);
}

function renderDropdown(results) {
    const dd = document.getElementById('searchDropdown');
    if (results.length === 0) {
        dd.innerHTML = '<div class="dropdown-empty">未找到，可手动输入</div>';
        dd.classList.add('active');
        return;
    }
    dd.innerHTML = results.map(f =>
        `<div class="dropdown-item" data-name="${esc(f.name)}">
            <span><span class="dropdown-item-name">${esc(f.name)}</span><span class="dropdown-item-cat">${f.category}</span></span>
            <span class="dropdown-item-cal"><span>${f.calPer100g}</span> 千卡/100g</span>
        </div>`
    ).join('');
    dd.classList.add('active');
    dd.querySelectorAll('.dropdown-item').forEach(item => {
        item.addEventListener('click', function() {
            const food = foodDatabase.find(f => f.name === this.dataset.name);
            if (food) {
                document.getElementById('foodSearch').value = food.name;
                selectedFood = food;
                selectedServing = null;
                dd.classList.remove('active');
                renderServingChips(food);
            }
        });
    });
}

function renderServingChips(food) {
    const selector = document.getElementById('servingSelector');
    const chips = document.getElementById('servingChips');
    selector.style.display = 'block';
    let html = '';
    if (food.servings) {
        html += food.servings.map(s => {
            const cal = Math.round(food.calPer100g * s.grams / 100);
            return `<button class="serving-chip" data-label="${esc(s.label)}" data-grams="${s.grams}">${esc(s.label)} <span class="chip-cal">(${s.grams}g·${cal}千卡)</span></button>`;
        }).join('');
    }
    html += `<button class="serving-chip serving-chip-custom" data-label="__custom__" data-grams="0">✏️ 自定义重量</button>`;
    chips.innerHTML = html;
    chips.querySelectorAll('.serving-chip').forEach(chip => {
        chip.addEventListener('click', function() {
            const label = this.dataset.label;
            const grams = parseInt(this.dataset.grams);
            if (label === '__custom__') { selectServing(null); }
            else { selectServing({ label, grams }); }
        });
    });
    if (food.servings && food.servings.length > 0) { selectServing(food.servings[0]); }
    else { selectServing(null); }
}

function selectServing(serving) {
    selectedServing = serving;
    document.querySelectorAll('.serving-chip').forEach(chip => {
        const label = chip.dataset.label;
        const grams = chip.dataset.grams;
        if (serving) { chip.classList.toggle('selected', label === serving.label && parseInt(grams) === serving.grams); }
        else { chip.classList.toggle('selected', chip.classList.contains('serving-chip-custom')); }
    });
    const customRow = document.getElementById('customGramRow');
    if (!serving) { customRow.style.display = 'flex'; document.getElementById('customGrams').focus(); }
    else { customRow.style.display = 'none'; }
    updateServingInfo();
}

function updateServingInfo() {
    const info = document.getElementById('selectedServingInfo');
    if (!selectedFood) { info.textContent = ''; return; }
    let grams = selectedServing ? selectedServing.grams : (parseInt(document.getElementById('customGrams').value) || 0);
    if (grams > 0) { info.textContent = `≈ ${grams}g · ${Math.round(selectedFood.calPer100g * grams / 100)} 千卡`; }
    else { info.textContent = ''; }
}

function resetSelection() {
    selectedFood = null; selectedServing = null;
    document.getElementById('foodSearch').value = '';
    document.getElementById('servingSelector').style.display = 'none';
    document.getElementById('customGramRow').style.display = 'none';
    document.getElementById('selectedServingInfo').textContent = '';
    document.getElementById('searchDropdown').classList.remove('active');
}

function addFoodToLog(food, grams, mealType, servingLabel) {
    const log = getFoodLog();
    const ratio = grams / 100;
    log.foods.push({
        id: Date.now(),
        foodName: food.name,
        grams, calPer100g: food.calPer100g, mealType,
        carbs: Math.round(food.carbs * ratio * 10) / 10,
        protein: Math.round(food.protein * ratio * 10) / 10,
        fat: Math.round(food.fat * ratio * 10) / 10,
        servingLabel: servingLabel || `${grams}g`,
        timestamp: new Date().toISOString(),
    });
    saveState();
    renderFoodPage();
    renderTrendPage();
    resetSelection();
}

function addCustomFoodToLog(name, calPer100g, grams, mealType) {
    const log = getFoodLog();
    log.foods.push({
        id: Date.now(),
        foodName: name, grams, calPer100g, mealType,
        carbs: 0, protein: 0, fat: 0,
        servingLabel: `${grams}g`,
        timestamp: new Date().toISOString(),
    });
    saveState();
    renderFoodPage();
    renderTrendPage();
    resetSelection();
}

// ============================================================
// 事件绑定
// ============================================================
function bindEvents() {
    // --- 底部导航 ---
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function() {
            switchPage(this.dataset.page);
        });
    });

    // --- 个人资料页 ---
    document.getElementById('userSelect').addEventListener('change', function() {
        state.currentUser = this.value;
        saveState();
        renderProfilePage();
        renderFoodPage();
        renderActivityPage();
        renderTrendPage();
    });
    document.getElementById('addUserBtn').addEventListener('click', function() {
        const id = 'u_' + Date.now();
        state.profiles[id] = { id, name: '新用户', height: 170, weight: 65, age: 25, gender: 'male', target: 2000, createdAt: Date.now() };
        state.currentUser = id;
        saveState();
        renderProfilePage();
    });
    document.getElementById('deleteUserBtn').addEventListener('click', function() {
        if (Object.keys(state.profiles).length <= 1) return;
        if (!confirm('确定要删除当前用户 "' + getProfile().name + '" 的所有数据吗？')) return;
        const uid = state.currentUser;
        delete state.profiles[uid];
        delete state.foodLogs[uid];
        delete state.activityLogs[uid];
        state.currentUser = Object.keys(state.profiles)[0];
        saveState();
        renderProfilePage();
    });
    document.getElementById('saveProfileBtn').addEventListener('click', function() {
        const profile = getProfile();
        profile.name = document.getElementById('profileName').value.trim() || '未命名';
        profile.gender = document.getElementById('profileGender').value;
        profile.height = parseFloat(document.getElementById('profileHeight').value) || 0;
        profile.weight = parseFloat(document.getElementById('profileWeight').value) || 0;
        profile.age = parseInt(document.getElementById('profileAge').value) || 0;
        profile.target = parseInt(document.getElementById('profileTarget').value) || 2000;
        saveState();
        renderProfilePage();
        renderFoodPage();
        renderActivityPage();
        renderTrendPage();
    });

    // --- 饮食页 ---
    const searchInput = document.getElementById('foodSearch');
    const dropdown = document.getElementById('searchDropdown');
    searchInput.addEventListener('input', function() {
        renderDropdown(searchFoods(this.value));
        if (selectedFood && selectedFood.name !== this.value) {
            selectedFood = null; selectedServing = null;
            document.getElementById('servingSelector').style.display = 'none';
        }
    });
    searchInput.addEventListener('focus', function() {
        if (this.value.trim()) renderDropdown(searchFoods(this.value));
    });
    document.addEventListener('click', function(e) {
        if (!searchInput.contains(e.target) && !dropdown.contains(e.target)) dropdown.classList.remove('active');
    });
    document.getElementById('addFoodBtn').addEventListener('click', function() {
        if (!selectedFood) {
            const val = searchInput.value.trim();
            if (val) {
                const food = foodDatabase.find(f => f.name === val);
                if (food) { selectedFood = food; renderServingChips(food); return; }
                document.getElementById('customFoodName').value = val;
                document.getElementById('customFoodForm').style.display = 'block';
            }
            return;
        }
        let grams = selectedServing ? selectedServing.grams : (parseInt(document.getElementById('customGrams').value) || 0);
        if (grams <= 0) { alert('请选择份量或输入重量'); return; }
        const mealType = document.getElementById('mealType').value;
        addFoodToLog(selectedFood, grams, mealType, selectedServing ? selectedServing.label : grams+'g');
    });
    searchInput.addEventListener('keydown', function(e) { if (e.key === 'Enter') document.getElementById('addFoodBtn').click(); });
    document.getElementById('customGrams').addEventListener('input', updateServingInfo);
    document.getElementById('showCustomForm').addEventListener('click', function() {
        const form = document.getElementById('customFoodForm');
        form.style.display = form.style.display === 'none' ? 'block' : 'none';
        if (form.style.display === 'block' && searchInput.value.trim() && !document.getElementById('customFoodName').value) {
            document.getElementById('customFoodName').value = searchInput.value.trim();
        }
    });
    document.getElementById('addCustomFoodBtn').addEventListener('click', function() {
        const name = document.getElementById('customFoodName').value.trim();
        const cal = parseInt(document.getElementById('customFoodCal').value, 10);
        const grams = parseInt(document.getElementById('customFoodGrams').value, 10) || 100;
        if (!name) { alert('请输入食物名称'); return; }
        if (!cal || cal < 1) { alert('请输入每100g的热量'); return; }
        addCustomFoodToLog(name, cal, grams, document.getElementById('mealType').value);
        document.getElementById('customFoodName').value = '';
        document.getElementById('customFoodCal').value = '';
        document.getElementById('customFoodGrams').value = '100';
        document.getElementById('customFoodForm').style.display = 'none';
    });
    document.getElementById('resetFoodBtn').addEventListener('click', function() {
        const log = getFoodLog();
        if (log.foods.length === 0) return;
        if (confirm('确定清空今天的食物记录吗？')) {
            log.foods = [];
            saveState();
            renderFoodPage();
            renderTrendPage();
        }
    });

    // --- 运动页 ---
    document.querySelectorAll('#activityLevelOptions .activity-card').forEach(card => {
        card.addEventListener('click', function() {
            const actLog = getActivityLog();
            actLog.activityLevel = this.dataset.level;
            saveState();
            renderActivityPage();
            renderTrendPage();
        });
    });
    document.querySelectorAll('#exerciseChips .exercise-chip').forEach(chip => {
        chip.addEventListener('click', function() {
            const actLog = getActivityLog();
            actLog.exerciseType = this.dataset.exercise;
            actLog.exerciseMin = parseInt(this.dataset.min);
            saveState();
            renderActivityPage();
            renderTrendPage();
        });
    });
    document.getElementById('addCustomExercise').addEventListener('click', function() {
        const min = parseInt(document.getElementById('customExerciseMin').value) || 0;
        if (min <= 0) return;
        const type = document.getElementById('customExerciseType').value;
        const actLog = getActivityLog();
        actLog.exerciseType = type;
        actLog.exerciseMin = min;
        saveState();
        renderActivityPage();
        renderTrendPage();
    });
}

// ============================================================
// 工具函数
// ============================================================
function esc(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// ============================================================
// 启动
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    loadState();
    bindEvents();
    switchPage('profile');
});
