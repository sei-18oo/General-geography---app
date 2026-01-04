import React, { useState } from 'react';
import { CheckCircle, XCircle, Lightbulb, BookOpen, Globe, Mountain } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const GeographyApp = () => {
  const [screen, setScreen] = useState('menu');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentSubQIndex, setCurrentSubQIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showHint, setShowHint] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [allResults, setAllResults] = useState({});
  const [aiAnalysis, setAiAnalysis] = useState('');
  const [loadingAnalysis, setLoadingAnalysis] = useState(false);
  
  // 行動追跡用の状態
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [changeCount, setChangeCount] = useState(0);
  const [hintViewTime, setHintViewTime] = useState(null);
  const [explanationViewTime, setExplanationViewTime] = useState(null);

  // 問題データ（全49問）
  const categories = [
    {
      id: 'q1-maps',
      name: '大問1：地図・地球儀・GIS',
      title: '地図や地球儀、地理情報について',
      icon: Globe,
      questions: [
        {
          number: 1,
          question: '太平洋を縦に走る、日付が変わる境界線を何と呼ぶか答えなさい。',
          type: 'text',
          correctAnswer: ['日付変更線'],
          hint: '経度180度付近を通る、日付が変わる境界線だよ！',
          explanation: '日付変更線は、地球上で日付が変わる境界線で、主に経度180度付近を通っています。この線を東から西に越えると日付が1日進み、西から東に越えると1日戻ります。'
        },
        {
          number: 2,
          question: '経度0度の線（本初子午線）が通る都市を、以下より一つ選びなさい。',
          type: 'choice',
          choices: ['ア パリ', 'イ ロンドン', 'ウ オスロ'],
          correctAnswer: ['イ ロンドン'],
          hint: 'グリニッジ天文台がある都市は？',
          explanation: '本初子午線（経度0度の線）はイギリスのロンドン郊外にあるグリニッジ天文台を通ります。この線を基準に東経・西経が決められています。'
        },
        {
          number: 3,
          question: 'カイロ（東経30度付近）が12月5日午後6時の時、ロサンゼルス（西経120度付近）での時間を答えなさい。',
          type: 'text',
          correctAnswer: ['12月5日午前8時'],
          hint: 'カイロとロサンゼルスの時差は約10時間だよ！',
          explanation: 'カイロは東経30度付近（UTC+2）、ロサンゼルスは西経120度付近（UTC-8）。時差は10時間（カイロの方が進んでいる）。カイロが18時なら、ロサンゼルスは18-10=8時（午前8時）'
        },
        {
          number: 4,
          question: 'ある地点が南緯30度、東経60度にあるとき、その対蹠点（地球の真裏の地点）の緯度と経度を答えなさい。',
          type: 'text',
          correctAnswer: ['北緯30度、西経120度', '北緯30度,西経120度', '北緯30度西経120度'],
          hint: '対蹠点は緯度は南北が逆、経度は180度差になるよ！',
          explanation: '地点が南緯30度、東経60度の場合、対蹠点は：緯度：南緯30度 → 北緯30度（南北が逆）、経度：東経60度 → 西経120度（180度-60度=120度）'
        },
        {
          number: 5,
          question: '正距方位図法について正しい説明を以下のア〜ウより一つ選び、記号で答えなさい。',
          type: 'choice',
          choices: ['ア 中心点からの距離と方位が正確に表される図法である。', 'イ 面積が正確に表される図法である。', 'ウ 角度が正確に表される図法である。'],
          correctAnswer: ['ア 中心点からの距離と方位が正確に表される図法である。'],
          hint: '正距方位図法は「正距」＝距離が正しい、「方位」＝方位が正しい！',
          explanation: '正距方位図法は、中心点からの距離と方位が正しく表される図法です。航空路線図などでよく使われ、中心からどの方向にどれくらいの距離かが正確にわかります。'
        },
        {
          number: 6,
          question: 'GISで、地理情報に関するデータを重ね合わせて表示することを何とよぶか答えなさい。',
          type: 'text',
          correctAnswer: ['オーバーレイ'],
          hint: '英語で「重ねる」という意味の言葉',
          explanation: 'オーバーレイはGISで複数のレイヤー（地図、人口分布、土地利用など）を重ね合わせて分析する機能です。'
        },
        {
          number: 7,
          question: '人工衛星からの電波を受信して現在位置を求めるシステムを何というか答えなさい。',
          type: 'text',
          correctAnswer: ['GNSS', '全球測位衛星システム'],
          hint: 'GPSの正式名称に近い言葉',
          explanation: 'GNSS（Global Navigation Satellite System：全球測位衛星システム）。GPS（アメリカ）、GLONASS（ロシア）、Galileo（EU）、みちびき（日本）などの総称です。'
        },
        {
          number: 8,
          question: 'GNSSの受信機が搭載され、身近な生活の中で広く使われているものの例を答えなさい。',
          type: 'text',
          correctAnswer: ['携帯端末', 'スマートフォン', 'スマホ', 'カーナビ'],
          hint: 'スマートフォンなど',
          explanation: 'スマートフォンやタブレット、カーナビなどに搭載されています。'
        }
      ]
    },
    {
      id: 'q2-transport',
      name: '大問2：交通・通信・グローバル化',
      title: '交通・通信の発達とグローバル化',
      icon: Globe,
      questions: [
        {
          number: 1,
          question: '物理的距離ではなく、移動に要する時間によって示される距離を何というか、答えなさい。',
          type: 'text',
          correctAnswer: ['時間距離'],
          hint: '「時間」という言葉が入るよ！物理的な距離ではなく、移動にかかる時間で測る距離のこと。',
          explanation: '時間距離とは、2地点間の物理的な距離ではなく、移動に必要な時間で表す距離のことです。交通機関の発達により、物理的距離は変わらなくても時間距離は短くなります。'
        },
        {
          number: 2,
          question: '東京〜パリ間の所要時間は、1958年には50時間であったが、1960年には28時間となった。この背景にはどのような変化があったか、答えなさい。',
          type: 'text',
          correctAnswer: ['北回り空路が使用されるようになった', '北回り空路', 'シベリア上空経由', 'シベリア経由'],
          hint: '1960年頃、飛行機のルートに大きな変化があったよ！どんな新しい空路が使えるようになった？',
          explanation: '1958年以前は南回りルート（東南アジア・インド経由）を使用していましたが、1960年頃から北回り空路（シベリア上空経由）が使用できるようになり、大幅に所要時間が短縮されました。'
        },
        {
          number: 3,
          question: '広域航空網の中継点として機能する巨大空港は、航空交通がより多くの地域をより効率的に結ぶのに役立っている。このような空港はなんとよばれるか、答えなさい。',
          type: 'text',
          correctAnswer: ['ハブ空港'],
          hint: '自転車の車輪の中心部を「ハブ」というよ。そこから放射状に路線が広がるイメージ！',
          explanation: 'ハブ空港（Hub Airport）とは、多数の航空路線が集中する拠点空港のことです。乗り継ぎ機能が充実しており、世界各地からの便が集まります。例：シンガポールのチャンギ空港、ドバイ空港など。'
        },
        {
          number: 4,
          question: '物流センターは、商品を効率的に配送するため、どのような場所に立地する傾向があるか説明しなさい。',
          type: 'text',
          correctAnswer: ['高速道路や空港、港の周辺など、貨物輸送の拠点となるところの近く', '高速道路のインターチェンジ付近', '空港周辺', '港湾地域', '交通の便が良い場所'],
          hint: '物流センターは商品を効率よく運ぶために、どんな交通施設の近くにあると便利？',
          explanation: '物流センターは、高速道路のインターチェンジ付近、空港周辺、港湾地域、大都市圏の周辺など、貨物輸送の拠点となる場所に立地します。これにより効率的な配送が可能になります。'
        },
        {
          number: 5,
          question: 'これまで固定電話の普及が進まなかった地域で、固定電話の普及率は低いまま、携帯電話が急速に普及している。なぜ携帯電話が固定電話よりも普及したのか、答えなさい。',
          type: 'text',
          correctAnswer: ['設備投資が比較的小さいから', '設備投資が小さい', 'インフラ投資が少ない', '基地局を設置するだけでよい'],
          hint: '固定電話は電話線を引く必要があるけど、携帯電話は…？',
          explanation: '携帯電話は固定電話と比べてインフラ投資が少なく、基地局を設置するだけで広範囲をカバーできます。このような現象を「リープフロッグ現象（蛙跳び現象）」と呼びます。'
        },
        {
          number: 6,
          question: '携帯電話やパソコンなどの端末を、インターネットを介して相互に接続することで可能になったことの例を、身近な生活の中でひとつあげなさい。',
          type: 'text',
          correctAnswer: ['スマートフォン一つで世界各地の商品を購入することが可能になった', '電子商取引', 'Eコマース', 'SNSでのコミュニケーション', 'オンライン授業', 'キャッシュレス決済'],
          hint: 'スマホやPCでできるようになったことを考えてみよう。買い物、コミュニケーション、学習など…',
          explanation: '電子商取引（Eコマース）、SNSでのコミュニケーション、オンライン授業・会議、スマート家電の遠隔操作、キャッシュレス決済、位置情報サービスなどが可能になりました（IoTの発展）。'
        }
      ]
    },
    {
      id: 'q3-maps-gis',
      name: '大問3：地形図・Web GIS',
      title: '地形図やWeb GISの使い方について',
      icon: Globe,
      questions: [
        {
          number: 1,
          question: '2万5千分の1地形図を使う場面として最もふさわしいものを以下のア〜ウより一つ選び、記号で答えなさい。',
          type: 'choice',
          choices: ['ア 住宅家賃と都心からの距離を調べるとき。', 'イ 日本周辺の海溝の深さを調べるとき。', 'ウ 登山中、山の地形を調べるとき。'],
          correctAnswer: ['ウ 登山中、山の地形を調べるとき。'],
          hint: '地形図は等高線で詳しい地形がわかるよ！',
          explanation: '2万5千分の1の地形図は、等高線によって詳細な地形（尾根、谷、斜面の傾斜など）を表現しているため、登山時の地形確認に最適です。'
        },
        {
          number: 2,
          question: '等高線について、山頂から下に向かってV字状に伸びている線は何を表しているか。以下のア〜ウより一つ選び、記号で答えなさい。',
          type: 'choice',
          choices: ['ア 尾根を表している', 'イ 谷を表している', 'ウ 川を表している'],
          correctAnswer: ['ア 尾根を表している'],
          hint: '等高線の形をよく考えよう！山頂から下る線が尾根だよ',
          explanation: '等高線が山頂から下に向かってV字状に伸びている場合、それは尾根を表しています。逆に、山の斜面に向かってV字が開いている場合は谷を表します。'
        },
        {
          number: 3,
          question: '地図記号について正しい説明を以下のア〜ウより一つ選び、記号で答えなさい。',
          type: 'choice',
          choices: ['ア 老人ホームの記号は赤い十字マークである', 'イ 病院の記号は赤い十字マークである', 'ウ 郵便局の記号は赤い十字マークである'],
          correctAnswer: ['イ 病院の記号は赤い十字マークである'],
          hint: '病院は医療施設だから十字マークが使われるよ',
          explanation: '地形図上で病院は赤い十字マーク（＋）で表されます。老人ホームは別の記号、郵便局は〒マークで表されます。'
        },
        {
          number: 4,
          question: 'Web GISの使い方として適切なものを以下のア〜エより選び、記号で答えなさい。（その1）',
          type: 'choice',
          choices: ['ア 洪水警報が出たので、「今昔マップ on the web」で過去の浸水地域を調べ、避難を開始した。', 'イ 修学旅行の自由行動で訪問する場所を「Google マップ」で班員や担任の先生と共有した。', 'ウ 台風の動きを調べるため、「地理院地図」で空中写真を表示した。', 'エ 地域を訪れる外国人訪問客の出身地を、「RESAS」で調べた。'],
          correctAnswer: ['イ 修学旅行の自由行動で訪問する場所を「Google マップ」で班員や担任の先生と共有した。'],
          hint: 'それぞれのツールの特徴を理解しよう！',
          explanation: 'Google マップは位置情報の共有機能があり、グループでの活動に最適です。'
        },
        {
          number: 5,
          question: 'Web GISの使い方として適切なものを以下のア〜エより選び、記号で答えなさい。（その2）',
          type: 'choice',
          choices: ['ア 洪水警報が出たので、「今昔マップ on the web」で過去の浸水地域を調べ、避難を開始した。', 'イ 修学旅行の自由行動で訪問する場所を「Google マップ」で班員や担任の先生と共有した。', 'ウ 台風の動きを調べるため、「地理院地図」で空中写真を表示した。', 'エ 地域を訪れる外国人訪問客の出身地を、「RESAS」で調べた。'],
          correctAnswer: ['エ 地域を訪れる外国人訪問客の出身地を、「RESAS」で調べた。'],
          hint: 'それぞれのツールの特徴を理解しよう！',
          explanation: 'RESAS（地域経済分析システム）は観光客の動向や出身地などのデータを分析できます。'
        }
      ]
    },
    {
      id: 'q4-earthquake',
      name: '大問4：地震',
      title: '地震',
      icon: Mountain,
      questions: [
        {
          number: 1,
          question: '地球の表面を覆う、厚さ100kmほどの硬い岩盤を何というか答えなさい。',
          type: 'text',
          correctAnswer: ['プレート'],
          hint: '英語で「板」という意味の言葉だよ！',
          explanation: 'プレート（plate）は、地球の表面を覆う厚さ約100kmの硬い岩盤のことです。地球の表面は十数枚のプレートで覆われており、それぞれが年間数cmの速さで移動しています。'
        },
        {
          number: 2,
          question: '日本列島付近では、海のプレートが陸のプレートの下に沈み込んでいる。このようなプレートの境界を何というか答えなさい。',
          type: 'text',
          correctAnswer: ['収束型境界', '沈み込み帯'],
          hint: 'プレート同士が「近づく」境界だよ。「収束」という言葉を使うよ！',
          explanation: '収束型境界（convergent boundary）は、2つのプレートが互いに近づき、衝突する境界のことです。日本列島周辺では、太平洋プレートやフィリピン海プレートが沈み込んでいます。'
        },
        {
          number: 3,
          question: '震源の真上の地表の地点を何というか答えなさい。',
          type: 'text',
          correctAnswer: ['震央'],
          hint: '「震」という字が入る！「震源」とは違うよ。',
          explanation: '震源（focus）は地下で地震が発生した地点、震央（epicenter）は震源の真上の地表の地点です。震央は地図上で地震の位置を示すときに使われます。'
        },
        {
          number: 4,
          question: '地震の揺れの大きさを表す尺度で、各地の被害の程度などによって決まるものを何というか答えなさい。',
          type: 'text',
          correctAnswer: ['震度'],
          hint: '日本では0から7まで（7は「震度7」）の10段階で表すよ！',
          explanation: '震度は各地点での揺れの大きさを表します。日本では震度0〜7の10段階（5弱・5強・6弱・6強を含む）で表示します。'
        },
        {
          number: 5,
          question: '地震のエネルギーの大きさを表す尺度を何というか答えなさい。',
          type: 'text',
          correctAnswer: ['マグニチュード'],
          hint: '英語の頭文字「M」で表されることが多いよ！',
          explanation: 'マグニチュード（magnitude）は、地震そのものが持つエネルギーの大きさを表す尺度です。マグニチュードが1大きくなると、エネルギーは約32倍になります。'
        },
        {
          number: 6,
          question: '日本で発生する地震のうち、プレート境界で発生する地震と、プレート内部で発生する地震の違いを説明しなさい。',
          type: 'text',
          correctAnswer: ['プレート境界型地震は規模が大きく広範囲に被害をもたらし、プレート内部の地震は規模は比較的小さいが震源が浅く局地的に大きな被害をもたらす', 'プレート境界型は規模が大きい、直下型は震源が浅い'],
          hint: '2011年の東日本大震災はプレート境界型、1995年の阪神・淡路大震災は直下型だよ！',
          explanation: 'プレート境界型地震は規模が大きく（M7〜9）広範囲に被害、津波の危険性が高い。直下型地震は規模は小さいが（M6〜7）震源が浅く局地的に大きな被害をもたらします。'
        },
        {
          number: 7,
          question: '地震の際、最初に到達する小さな揺れを何というか答えなさい。',
          type: 'text',
          correctAnswer: ['P波', '初期微動'],
          hint: 'Primary（最初の）波の略だよ！',
          explanation: 'P波（Primary wave）は最初に到達する縦波で、速度が速い（約7km/秒）。小さな揺れ（初期微動）です。'
        },
        {
          number: 8,
          question: '地震の際、後から到達する大きな揺れを何というか答えなさい。',
          type: 'text',
          correctAnswer: ['S波', '主要動'],
          hint: 'Secondary（2番目の）波の略だよ！',
          explanation: 'S波（Secondary wave）は横波で、P波より遅く到達しますが、揺れが大きく建物被害の主な原因となります。'
        },
        {
          number: 9,
          question: '地震発生時の岩盤のずれによって生じる、地表に現れた割れ目や段差を何というか答えなさい。',
          type: 'text',
          correctAnswer: ['断層', '地震断層'],
          hint: '活動的なものは「活断層」と呼ばれるよ！',
          explanation: '断層（fault）は、岩盤に力が加わって破壊され、ずれが生じた面のことです。正断層、逆断層、横ずれ断層などがあります。'
        },
        {
          number: 10,
          question: '海底で発生した地震により、海水が大きく持ち上げられて発生する波を何というか答えなさい。',
          type: 'text',
          correctAnswer: ['津波'],
          hint: '海岸に近づくと波高が急激に高くなるよ！',
          explanation: '津波（tsunami）は、海底で地震が発生し、海底が急激に隆起・沈降することで海水が大きく動き、波として伝わる現象です。東日本大震災では最大波高40m以上を記録しました。'
        },
        {
          number: 11,
          question: 'プレートの沈み込み帯では、海洋プレートが大陸プレートの下に沈み込んでいる。この沈み込みによってできる海底の深い溝を何というか答えなさい。',
          type: 'text',
          correctAnswer: ['海溝'],
          hint: '日本周辺には日本海溝、南海トラフなどがあるよ！',
          explanation: '海溝（trench）は、海洋プレートが大陸プレートの下に沈み込む場所にできる、深さ6,000m以上の細長い溝状の地形です。'
        },
        {
          number: 12,
          question: '震源と震央の違いを簡潔に説明しなさい。',
          type: 'text',
          correctAnswer: ['震源は地下で地震が発生した地点で、震央は震源の真上の地表の地点である', '震源は地下、震央は地表'],
          hint: '震源は地下、震央は地表だよ！',
          explanation: '震源（Focus）は地下で地震が実際に発生した地点。震央（Epicenter）は震源の真上の地表の地点で、地図上で地震の位置を示すときに使います。'
        },
        {
          number: 13,
          question: 'プレートが互いに離れていく境界を何というか答えなさい。',
          type: 'text',
          correctAnswer: ['発散型境界'],
          hint: '「発散」は「離れていく」という意味だよ！',
          explanation: '発散型境界（divergent boundary）は、プレートが互いに離れていく境界で、その間からマントルが上昇して新しい海洋プレートが作られます。例：大西洋中央海嶺'
        },
        {
          number: 14,
          question: 'プレートが横にずれる境界で、大規模な地震が発生しやすい断層を何というか答えなさい。',
          type: 'text',
          correctAnswer: ['トランスフォーム断層', '横ずれ断層'],
          hint: 'アメリカ西海岸のサンアンドレアス断層が有名だよ！',
          explanation: 'トランスフォーム断層（transform fault）は、プレートが水平方向にずれ動く境界です。例：サンアンドレアス断層（1906年サンフランシスコ地震の原因）'
        },
        {
          number: 15,
          question: '緊急地震速報は、P波とS波のどのような性質を利用しているか説明しなさい。',
          type: 'text',
          correctAnswer: ['P波の方がS波より速く伝わる性質を利用し、P波を検知して大きな揺れが来る前に警報を出している', 'P波が速い性質を利用'],
          hint: 'P波は速いけど揺れは小さい、S波は遅いけど揺れは大きい！',
          explanation: 'P波を検知して震源の位置とマグニチュードを推定し、S波が到達する前に各地への到達時刻と予想震度を計算して警報を発表します。'
        }
      ]
    },
    {
      id: 'q5-volcano',
      name: '大問5：火山',
      title: '火山',
      icon: Mountain,
      questions: [
        {
          number: 1,
          question: '環太平洋造山帯に属する地域の特徴として正しいものを、以下のア〜エより一つ選び、記号で答えなさい。',
          type: 'choice',
          choices: ['ア 地震や火山活動がほとんど見られない安定した地域である', 'イ 地震や火山活動が活発で、世界の活火山の多くが分布している', 'ウ アフリカ大陸の中央部を南北に走る造山帯である', 'エ 古い時代の安定した地層からなる楯状地が広がっている'],
          correctAnswer: ['イ 地震や火山活動が活発で、世界の活火山の多くが分布している'],
          hint: '「環太平洋」という名前の通り、太平洋を取り囲むようにある造山帯だよ！',
          explanation: '環太平洋造山帯（Pacific Ring of Fire）は、太平洋を取り囲むように分布する造山帯で、世界の活火山の約60%が集中し、世界の大地震の約90%がこの地域で発生します。'
        },
        {
          number: 2,
          question: 'マグマが地表に噴出したものを何というか答えなさい。',
          type: 'text',
          correctAnswer: ['溶岩'],
          hint: '温度が高く、ドロドロに溶けた岩石だよ！',
          explanation: 'マグマは地下にある高温で溶けた岩石、溶岩（lava）はマグマが地表に噴出したものです。溶岩の温度は約800〜1200℃です。'
        },
        {
          number: 3,
          question: '火山の形状と噴火の様式について、以下の組み合わせで正しいものを選びなさい。（その1）',
          type: 'choice',
          choices: ['ア 溶岩の粘性が高い → 爆発的噴火 → 急傾斜の火山', 'イ 溶岩の粘性が高い → 穏やかな噴火 → なだらかな火山', 'ウ 溶岩の粘性が低い → 爆発的噴火 → 急傾斜の火山', 'エ 溶岩の粘性が低い → 穏やかな噴火 → なだらかな火山'],
          correctAnswer: ['ア 溶岩の粘性が高い → 爆発的噴火 → 急傾斜の火山'],
          hint: '粘り気が強い溶岩は流れにくくて、山が急になるよ！',
          explanation: '粘性が高い溶岩（流紋岩質・安山岩質）は流れにくく、ガスが抜けにくいため爆発的噴火となり、急傾斜の火山ができます。例：昭和新山、雲仙岳'
        },
        {
          number: 4,
          question: 'カルデラとは何か、簡潔に説明しなさい。',
          type: 'text',
          correctAnswer: ['火山活動によってできた大規模なくぼ地', '火山の噴火で山頂部が陥没してできた大きなくぼ地', '大規模噴火後に陥没したくぼ地'],
          hint: 'スペイン語で「大鍋」という意味。火山の頂上が陥没してできるよ！',
          explanation: 'カルデラ（caldera）は、大規模な火山噴火の後、マグマだまりが空になって地表が陥没することでできる、大きなくぼ地のことです。例：阿蘇カルデラ、十和田湖'
        },
        {
          number: 5,
          question: '日本列島に火山が多い理由を、プレートの動きと関連づけて説明しなさい。',
          type: 'text',
          correctAnswer: ['海洋プレートが大陸プレートの下に沈み込む際、高温・高圧でマグマが発生するため', 'プレート沈み込みでマグマが発生', '沈み込むプレートから水分が放出されマグマができる'],
          hint: '海のプレートが沈み込むと、何が溶けてマグマになる？',
          explanation: '太平洋プレートやフィリピン海プレートが沈み込む際、水分が放出され、それによってマントルの融点が下がりマグマが発生します。このため日本列島の太平洋側に火山が多く分布します。'
        },
        {
          number: 6,
          question: '富士山のような急傾斜の円錐形をした火山を何というか答えなさい。',
          type: 'text',
          correctAnswer: ['成層火山', 'コニーデ'],
          hint: '溶岩と火山灰が層状に積み重なっているよ！',
          explanation: '成層火山（stratovolcano）は、溶岩流と火山砕屑物が交互に積み重なってできた円錐形の火山です。マグマの粘性は中程度（安山岩質が多い）。例：富士山、浅間山、桜島'
        },
        {
          number: 7,
          question: 'ハワイのマウナ・ロア山のような、なだらかな形の火山を何というか答えなさい。',
          type: 'text',
          correctAnswer: ['楯状火山', 'アスピーテ'],
          hint: '盾（たて）を伏せたような形だよ！',
          explanation: '楯状火山（shield volcano）は、粘性の低い玄武岩質の溶岩が広範囲に流れ出て形成された、なだらかな形の火山です。例：マウナ・ロア、キラウエア'
        },
        {
          number: 8,
          question: '大規模噴火の後に山頂部が陥没してできた大きなくぼ地を何というか、カタカナで答えなさい。',
          type: 'text',
          correctAnswer: ['カルデラ'],
          hint: 'スペイン語で「大鍋」という意味の言葉だよ！直径が2km以上のくぼ地を指すよ。',
          explanation: 'カルデラは、大規模な火山噴火でマグマが大量に噴出し、空になったマグマだまりの上部が陥没してできる大きなくぼ地です。例：阿蘇カルデラ、十和田湖、摩周湖'
        },
        {
          number: 9,
          question: '火山噴出物のうち、直径2mm以下の細かい粒子を何というか答えなさい。',
          type: 'text',
          correctAnswer: ['火山灰'],
          hint: '粒の大きさで「火山れき」「火山灰」などに分類されるよ！',
          explanation: '火山噴出物は粒の大きさで分類されます。火山弾（64mm以上）、火山れき（2〜64mm）、火山灰（2mm以下）。火山灰は風に運ばれて遠くまで飛散します。'
        },
        {
          number: 10,
          question: '火山の噴火に伴って発生する、高温の火山灰・軽石・火山ガスなどが高速で斜面を流れ下る現象を何というか答えなさい。',
          type: 'text',
          correctAnswer: ['火砕流'],
          hint: '時速100km以上の速度で流れ下り、非常に危険だよ！',
          explanation: '火砕流（pyroclastic flow）は、火山の爆発的噴火に伴って発生する、高温（数百℃〜1000℃）の火山灰・軽石・火山ガスなどが混ざった流れです。時速100〜数百kmで流れ下ります。'
        },
        {
          number: 11,
          question: '火山活動がもたらす恵みとして適切なものを、以下のア〜エより選び、記号で答えなさい。（その1）',
          type: 'choice',
          choices: ['ア 温泉', 'イ 津波', 'ウ 地熱発電', 'エ 土砂災害'],
          correctAnswer: ['ア 温泉'],
          hint: '火山は災害だけでなく、私たちに様々な恵みももたらすよ！',
          explanation: '火山活動がもたらす恵みには、温泉、地熱発電、肥沃な土壌、鉱物資源、観光資源などがあります。'
        },
        {
          number: 12,
          question: '火山活動がもたらす恵みとして適切なものを、以下のア〜エより選び、記号で答えなさい。（その2）',
          type: 'choice',
          choices: ['ア 温泉', 'イ 津波', 'ウ 地熱発電', 'エ 土砂災害'],
          correctAnswer: ['ウ 地熱発電'],
          hint: '火山は災害だけでなく、私たちに様々な恵みももたらすよ！',
          explanation: '地熱発電は地下の熱を利用して発電する再生可能エネルギーで、火山地域で活用されています。'
        },
        {
          number: 13,
          question: '沈み込むプレートから放出された水分によってマントルが溶けてマグマが発生し、地表に噴出すると何ができるか答えなさい。',
          type: 'text',
          correctAnswer: ['火山'],
          hint: '日本列島の太平洋側に多く分布しているものだよ！',
          explanation: '沈み込むプレートから水分が放出され、それによってマントルが溶けてマグマが発生します。このマグマが地表に上昇して噴出すると火山ができます。'
        },
        {
          number: 14,
          question: '富士山のような急傾斜の円錐形をした成層火山は、溶岩の粘性が高いか低いか答えなさい。',
          type: 'text',
          correctAnswer: ['中程度', '高い'],
          hint: '成層火山は楯状火山よりは粘り気が強いよ！',
          explanation: '成層火山は粘性が中程度の溶岩（安山岩質）でできています。粘性が低い溶岩は楯状火山、粘性が高い溶岩は溶岩円頂丘（鐘状火山）になります。'
        },
        {
          number: 15,
          question: '活火山とは、どのような火山のことか説明しなさい。',
          type: 'text',
          correctAnswer: ['過去1万年以内に噴火した火山、または現在活発な噴気活動がある火山', '過去1万年以内に噴火した火山', '現在噴気活動がある火山'],
          hint: '「現在噴火している火山」だけではないよ！',
          explanation: '活火山の定義（気象庁）：過去おおむね1万年以内に噴火した火山、または現在活発な噴気活動がある火山。日本には111個の活火山があります（世界の約7%）。'
        }
      ]
    }
  ];

  // 選択されたカテゴリーのデータ
  const currentCategory = categories.find(c => c.id === selectedCategory);
  const currentQuestion = currentCategory?.questions[currentSubQIndex];
  const userAnswer = answers[currentSubQIndex]?.answer;
  const isSubmitted = answers[currentSubQIndex]?.submitted;
  const isCorrect = answers[currentSubQIndex]?.correct;

  // 解答チェック関数
  const checkAnswer = (userAns, correctAns) => {
    if (!userAns) return false;
    const normalizedUserAns = userAns.toLowerCase().trim().replace(/\s+/g, '');
    
    if (Array.isArray(correctAns)) {
      return correctAns.some(ans => {
        const normalizedCorrectAns = ans.toLowerCase().trim().replace(/\s+/g, '');
        return normalizedUserAns === normalizedCorrectAns || 
               normalizedUserAns.includes(normalizedCorrectAns) ||
               normalizedCorrectAns.includes(normalizedUserAns);
      });
    }
    const normalizedCorrectAns = correctAns.toLowerCase().trim().replace(/\s+/g, '');
    return normalizedUserAns === normalizedCorrectAns || 
           normalizedUserAns.includes(normalizedCorrectAns) ||
           normalizedCorrectAns.includes(normalizedUserAns);
  };

  // 解答処理
  const handleAnswer = (value) => {
    const currentAnswer = answers[currentSubQIndex]?.answer;
    const newChangeCount = currentAnswer && currentAnswer !== value ? changeCount + 1 : changeCount;
    setChangeCount(newChangeCount);
    
    setAnswers({
      ...answers,
      [currentSubQIndex]: {
        ...answers[currentSubQIndex],
        answer: value,
        changes: newChangeCount
      }
    });
  };

  // ヒント表示切り替え
  const handleHintToggle = () => {
    if (!showHint && hintViewTime === null) {
      const timeUntilHint = Math.round((Date.now() - questionStartTime) / 1000);
      setHintViewTime(timeUntilHint);
    }
    setShowHint(!showHint);
  };

  // 解説表示切り替え
  const handleExplanationToggle = () => {
    if (!showExplanation && explanationViewTime === null) {
      const timeUntilExplanation = Math.round((Date.now() - questionStartTime) / 1000);
      setExplanationViewTime(timeUntilExplanation);
    }
    setShowExplanation(!showExplanation);
  };

  // 解答送信
  const handleSubmit = () => {
    if (!userAnswer || userAnswer.trim() === '') {
      alert('解答を入力してください');
      return;
    }
    
    const timeSpent = Math.round((Date.now() - questionStartTime) / 1000);
    const isCorrectAnswer = checkAnswer(userAnswer, currentQuestion.correctAnswer);
    
    setAnswers({
      ...answers,
      [currentSubQIndex]: {
        ...answers[currentSubQIndex],
        submitted: true,
        correct: isCorrectAnswer,
        timeSpent: timeSpent,
        changes: changeCount,
        usedHint: hintViewTime !== null,
        usedExplanation: explanationViewTime !== null,
        hintViewTime: hintViewTime,
        explanationViewTime: explanationViewTime
      }
    });
    setSubmitted(true);
  };

  // 次の問題へ
  const handleNext = () => {
    if (currentSubQIndex < currentCategory.questions.length - 1) {
      setCurrentSubQIndex(currentSubQIndex + 1);
      setSubmitted(false);
      setShowHint(false);
      setShowExplanation(false);
      setQuestionStartTime(Date.now());
      setChangeCount(0);
      setHintViewTime(null);
      setExplanationViewTime(null);
    } else {
      // カテゴリー終了 - 詳細な結果を保存
      const correctCount = Object.values(answers).filter(a => a.correct).length;
      const totalCount = currentCategory.questions.length;
      const wrongQuestions = currentCategory.questions.filter((q, idx) => !answers[idx]?.correct);
      
      const avgTime = Object.values(answers).reduce((sum, a) => sum + (a.timeSpent || 0), 0) / totalCount;
      const slowQuestions = currentCategory.questions.filter((q, idx) => 
        answers[idx]?.timeSpent > avgTime * 1.5
      ).map((q) => ({
        ...q,
        timeSpent: answers[currentCategory.questions.indexOf(q)]?.timeSpent
      }));
      
      const hesitatedQuestions = currentCategory.questions.filter((q, idx) => 
        answers[idx]?.changes >= 2
      );
      
      const hintDependentQuestions = currentCategory.questions.filter((q, idx) => 
        answers[idx]?.usedHint || answers[idx]?.usedExplanation
      );
      
      const detailedAnswers = Object.keys(answers).map(idx => ({
        questionNumber: currentCategory.questions[idx].number,
        question: currentCategory.questions[idx].question,
        correct: answers[idx].correct,
        timeSpent: answers[idx].timeSpent,
        changes: answers[idx].changes,
        usedHint: answers[idx].usedHint,
        usedExplanation: answers[idx].usedExplanation,
        hintViewTime: answers[idx].hintViewTime,
        explanationViewTime: answers[idx].explanationViewTime
      }));
      
      const categoryResult = {
        name: currentCategory.name,
        total: totalCount,
        correct: correctCount,
        wrongQuestions: wrongQuestions,
        slowQuestions: slowQuestions,
        hesitatedQuestions: hesitatedQuestions,
        hintDependentQuestions: hintDependentQuestions,
        avgTime: Math.round(avgTime),
        detailedAnswers: detailedAnswers,
        timestamp: new Date().toISOString()
      };
      
      setAllResults({
        ...allResults,
        [selectedCategory]: categoryResult
      });
      
      setScreen('categoryAnalysis');
      generateAIAnalysis(categoryResult, false);
    }
  };

  // AI分析生成
  const generateAIAnalysis = async (categoryData, isOverall = false) => {
    setLoadingAnalysis(true);
    setAiAnalysis('');
    
    try {
      const prompt = isOverall 
        ? `あなたは地理学習の専門家です。生徒一人ひとりの学習パターンを分析し、個別最適化されたアドバイスを提供します。

以下の詳細な学習データを分析してください：

${Object.entries(categoryData).map(([catId, data]) => {
  const hintUsageRate = data.detailedAnswers ? 
    Math.round((data.detailedAnswers.filter(a => a.usedHint || a.usedExplanation).length / data.total) * 100) : 0;
  return `【${data.name}】
- 正答率: ${Math.round(data.correct/data.total*100)}% (${data.correct}/${data.total}問)
- 平均解答時間: ${data.avgTime}秒
- ヒント使用率: ${hintUsageRate}%
- 時間がかかった問題: ${data.slowQuestions?.length || 0}問
- 迷った問題: ${data.hesitatedQuestions?.length || 0}問`;
}).join('\n\n')}

以下の観点で250字程度の具体的なアドバイスを提供してください：
1. この生徒の学習パターンの特徴
2. 最優先で取り組むべき課題
3. 効果的な学習方法
4. 次のステップ`
        : `あなたは地理学習の専門家です。この生徒の詳細な学習行動を分析し、個別最適化されたアドバイスを提供してください。

【カテゴリー】${categoryData.name}
【正答率】${Math.round(categoryData.correct/categoryData.total*100)}% (${categoryData.correct}/${categoryData.total}問)
【平均解答時間】${categoryData.avgTime}秒

${categoryData.slowQuestions && categoryData.slowQuestions.length > 0 ? `
【時間がかかった問題】
${categoryData.slowQuestions.map(q => `- 問${q.number}: ${q.question} (${q.timeSpent}秒)`).join('\n')}
` : ''}

${categoryData.hintDependentQuestions && categoryData.hintDependentQuestions.length > 0 ? `
【ヒントを使用した問題】
${categoryData.hintDependentQuestions.map((q) => {
  const detail = categoryData.detailedAnswers.find(a => a.questionNumber === q.number);
  return `- 問${q.number}: ${q.question}${detail?.usedExplanation ? '（大ヒントまで確認）' : ''}`;
}).join('\n')}
` : ''}

この生徒の学習パターンを踏まえ、200字程度で以下を含む具体的なアドバイスを提供してください：
1. この生徒特有の弱点
2. 優先的に復習すべき具体的な内容
3. この生徒に最適な学習アプローチ`;

      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1500,
          messages: [
            { role: 'user', content: prompt }
          ]
        })
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }

      const data = await response.json();
      const analysisText = data.content?.find(c => c.type === 'text')?.text;
      
      if (!analysisText) {
        throw new Error('分析テキストが見つかりません');
      }
      
      setAiAnalysis(analysisText);
    } catch (error) {
      console.error('AI分析エラー:', error);
      
      const hintUsage = categoryData.detailedAnswers?.filter(a => a.usedHint || a.usedExplanation).length || 0;
      const hintRate = Math.round((hintUsage / categoryData.total) * 100);
      
      setAiAnalysis(`【学習パターン分析】

正答率: ${Math.round((categoryData.correct / categoryData.total) * 100)}%
平均解答時間: ${categoryData.avgTime}秒
ヒント使用率: ${hintRate}%

${categoryData.slowQuestions?.length > 0 ? `⚠️ 時間がかかった問題が${categoryData.slowQuestions.length}問あります。これらの分野は理解が不十分な可能性があるため、基礎から復習することをお勧めします。\n\n` : ''}${categoryData.hesitatedQuestions?.length > 0 ? `🤔 迷った問題が${categoryData.hesitatedQuestions.length}問あります。知識が曖昧な部分があるため、該当分野の確認問題を繰り返し解きましょう。\n\n` : ''}${hintRate > 50 ? `💡 ヒント使用率が高めです。まずはヒントなしで考える時間を十分に取り、自力で解答する力をつけていきましょう。\n\n` : ''}${categoryData.wrongQuestions?.length > 0 ? `間違えた${categoryData.wrongQuestions.length}問を重点的に復習し、なぜ間違えたのかを理解することが重要です。` : '全問正解です！素晴らしい成績です！'}`);
    } finally {
      setLoadingAnalysis(false);
    }
  };

  // リセット
  const handleReset = () => {
    setScreen('menu');
    setSelectedCategory(null);
    setCurrentSubQIndex(0);
    setAnswers({});
    setShowHint(false);
    setShowExplanation(false);
    setSubmitted(false);
    setAiAnalysis('');
    setQuestionStartTime(Date.now());
    setChangeCount(0);
    setHintViewTime(null);
    setExplanationViewTime(null);
  };

  // カテゴリー開始
  const handleStartCategory = (categoryId) => {
    setSelectedCategory(categoryId);
    setScreen('question');
    setCurrentSubQIndex(0);
    setAnswers({});
    setShowHint(false);
    setShowExplanation(false);
    setSubmitted(false);
    setAiAnalysis('');
    setQuestionStartTime(Date.now());
    setChangeCount(0);
    setHintViewTime(null);
    setExplanationViewTime(null);
  };

  // 全体分析表示
  const handleShowOverallAnalysis = () => {
    setScreen('overallAnalysis');
    generateAIAnalysis(allResults, true);
  };

  // 進捗計算
  const totalSubQuestions = currentCategory?.questions.length || 0;
  const completedSubQuestions = Object.keys(answers).filter(k => answers[k].submitted).length;

  // メニュー画面
  if (screen === 'menu') {
    const completedCategories = Object.keys(allResults).length;
    const totalCategories = categories.length;

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h1 className="text-3xl font-bold text-indigo-700 mb-2 flex items-center gap-2">
              <Globe className="text-green-600" size={36} />
              地理総合 学習アプリ
            </h1>
            <div className="text-gray-600">学習したカテゴリー: {completedCategories} / {totalCategories}</div>
            <div className="text-sm text-gray-500 mt-1">全49問収録</div>
          </div>

          {completedCategories > 0 && (
            <button
              onClick={handleShowOverallAnalysis}
              className="w-full mb-6 p-4 bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white rounded-lg font-semibold transition-all flex items-center justify-center gap-2"
            >
              <Lightbulb size={20} />
              全体の学習分析を見る
            </button>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {categories.map((category) => {
              const result = allResults[category.id];
              const percentage = result ? Math.round((result.correct / result.total) * 100) : null;
              const IconComponent = category.icon;

              return (
                <div
                  key={category.id}
                  onClick={() => handleStartCategory(category.id)}
                  className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-all cursor-pointer border-2 border-transparent hover:border-indigo-300"
                >
                  <div className="flex items-start gap-3">
                    <IconComponent className="text-indigo-600 flex-shrink-0" size={24} />
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-1">{category.name}</h3>
                      <div className="text-sm text-gray-600">{category.questions.length}問</div>
                      {result && (
                        <div className="mt-2 pt-2 border-t">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">前回の結果:</span>
                            <span className={`font-semibold ${percentage >= 80 ? 'text-green-600' : percentage >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>
                              {percentage}点
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // 問題画面
  if (screen === 'question' && currentQuestion) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h1 className="text-2xl font-bold text-indigo-700 mb-2">{currentCategory.title}</h1>
            <div className="flex items-center gap-4">
              <span className="text-gray-600">進捗: {completedSubQuestions} / {totalSubQuestions}</span>
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-indigo-600 h-2 rounded-full transition-all"
                  style={{ width: `${(completedSubQuestions / totalSubQuestions) * 100}%` }}
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <div className="border-b pb-4 mb-4">
              <h3 className="text-lg font-semibold mb-4">問{currentQuestion.number}: {currentQuestion.question}</h3>

              {currentQuestion.type === 'choice' ? (
                <div className="grid grid-cols-1 gap-2 mb-4">
                  {currentQuestion.choices.map((choice, idx) => (
                    <button
                      key={idx}
                      onClick={() => !isSubmitted && handleAnswer(choice)}
                      disabled={isSubmitted}
                      className={`p-3 rounded-lg text-left transition-all ${
                        userAnswer === choice
                          ? isSubmitted
                            ? isCorrect
                              ? 'bg-green-100 border-2 border-green-500'
                              : 'bg-red-100 border-2 border-red-500'
                            : 'bg-indigo-100 border-2 border-indigo-500'
                          : isSubmitted && currentQuestion.correctAnswer.some(ans => choice.includes(ans) || ans.includes(choice))
                          ? 'bg-green-50 border-2 border-green-300'
                          : 'bg-gray-50 border border-gray-300 hover:bg-gray-100'
                      } ${isSubmitted ? 'cursor-default' : 'cursor-pointer'}`}
                    >
                      <div className="flex items-center gap-2">
                        {isSubmitted && currentQuestion.correctAnswer.some(ans => choice.includes(ans) || ans.includes(choice)) && (
                          <CheckCircle className="text-green-600" size={20} />
                        )}
                        {isSubmitted && userAnswer === choice && !isCorrect && (
                          <XCircle className="text-red-600" size={20} />
                        )}
                        <span>{choice}</span>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="mb-4">
                  <input
                    type="text"
                    value={userAnswer || ''}
                    onChange={(e) => !isSubmitted && handleAnswer(e.target.value)}
                    disabled={isSubmitted}
                    placeholder="解答を入力してください"
                    className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:outline-none disabled:bg-gray-100"
                  />
                  {isSubmitted && (
                    <div className={`mt-2 p-2 rounded ${isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {isCorrect ? '✓ 正解！' : `✗ 不正解　正解例: ${Array.isArray(currentQuestion.correctAnswer) ? currentQuestion.correctAnswer[0] : currentQuestion.correctAnswer}`}
                    </div>
                  )}
                </div>
              )}

              <div className="flex gap-2 mb-4">
                <button
                  onClick={handleHintToggle}
                  className="flex items-center gap-2 px-4 py-2 bg-yellow-100 hover:bg-yellow-200 text-yellow-800 rounded-lg transition-all"
                >
                  <Lightbulb size={18} />
                  {showHint ? 'ヒントを非表示' : '💡ヒントを見る'}
                </button>
                
                <button
                  onClick={handleExplanationToggle}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-100 hover:bg-blue-200 text-blue-800 rounded-lg transition-all"
                >
                  <BookOpen size={18} />
                  {showExplanation ? '解説を非表示' : '📝解説を見る'}
                </button>
              </div>

              {showHint && (
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4 rounded">
                  <p className="text-sm text-yellow-800">💡 {currentQuestion.hint}</p>
                </div>
              )}

              {showExplanation && (
                <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4 rounded">
                  <p className="text-sm text-blue-800">📝 {currentQuestion.explanation}</p>
                </div>
              )}

              {!isSubmitted ? (
                <button
                  onClick={handleSubmit}
                  disabled={!userAnswer || userAnswer.trim() === ''}
                  className={`w-full py-3 rounded-lg font-semibold transition-all ${
                    userAnswer && userAnswer.trim() !== ''
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  解答する
                </button>
              ) : (
                <div>
                  <div className={`p-4 rounded-lg mb-4 ${
                    isCorrect ? 'bg-green-100 border border-green-300' : 'bg-red-100 border border-red-300'
                  }`}>
                    <div className="flex items-center gap-2">
                      {isCorrect ? (
                        <>
                          <CheckCircle className="text-green-600" size={24} />
                          <span className="text-green-800 font-semibold">正解！</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="text-red-600" size={24} />
                          <span className="text-red-800 font-semibold">不正解</span>
                        </>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={handleNext}
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition-all"
                  >
                    {currentSubQIndex < currentCategory.questions.length - 1 ? '次の問題へ' : '結果を見る'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // カテゴリー分析画面
  if (screen === 'categoryAnalysis') {
    const result = allResults[selectedCategory];
    if (!result) return null;

    const percentage = Math.round((result.correct / result.total) * 100);
    const pieData = [
      { name: '正解', value: result.correct, color: '#10b981' },
      { name: '不正解', value: result.total - result.correct, color: '#ef4444' }
    ];

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h1 className="text-2xl font-bold text-indigo-700 mb-4">カテゴリー結果</h1>
            
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-6 mb-6">
              <h3 className="text-xl font-semibold mb-2">{result.name}</h3>
              <div className="text-5xl font-bold text-indigo-600 mb-2">{percentage}点</div>
              <div className="text-gray-700">{result.correct} / {result.total} 問正解</div>
              {result.avgTime && (
                <div className="text-gray-600 mt-2">平均解答時間: {result.avgTime}秒</div>
              )}
            </div>

            <div className="mb-6">
              <h4 className="text-lg font-semibold mb-4">正答率</h4>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {result.slowQuestions && result.slowQuestions.length > 0 && (
              <div className="mb-6">
                <h4 className="text-lg font-semibold mb-3">⏱️ 時間がかかった問題</h4>
                <div className="space-y-2">
                  {result.slowQuestions.map((q, idx) => (
                    <div key={idx} className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                      <div className="flex justify-between items-start">
                        <span className="flex-1"><span className="font-semibold">問{q.number}:</span> {q.question}</span>
                        <span className="text-orange-700 font-semibold ml-2">{q.timeSpent}秒</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {result.hesitatedQuestions && result.hesitatedQuestions.length > 0 && (
              <div className="mb-6">
                <h4 className="text-lg font-semibold mb-3">🤔 迷った問題</h4>
                <div className="space-y-2">
                  {result.hesitatedQuestions.map((q, idx) => (
                    <div key={idx} className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                      <span className="font-semibold">問{q.number}:</span> {q.question}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {result.hintDependentQuestions && result.hintDependentQuestions.length > 0 && (
              <div className="mb-6">
                <h4 className="text-lg font-semibold mb-3">💡 ヒントを使用した問題</h4>
                <div className="space-y-2">
                  {result.hintDependentQuestions.map((q, idx) => {
                    const detail = result.detailedAnswers?.find(a => a.questionNumber === q.number);
                    return (
                      <div key={idx} className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="flex justify-between items-start">
                          <span className="flex-1"><span className="font-semibold">問{q.number}:</span> {q.question}</span>
                          <div className="text-sm text-blue-700 ml-2">
                            {detail?.usedHint && <div>ヒント使用</div>}
                            {detail?.usedExplanation && <div>解説使用</div>}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {result.wrongQuestions.length > 0 && (
              <div className="mb-6">
                <h4 className="text-lg font-semibold mb-3">❌ 間違えた問題</h4>
                <div className="space-y-2">
                  {result.wrongQuestions.map((q, idx) => (
                    <div key={idx} className="p-3 bg-red-50 rounded-lg border border-red-200">
                      <span className="font-semibold">問{q.number}:</span> {q.question}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-blue-50 border-l-4 border-blue-400 p-6 mb-6 rounded">
              <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <Lightbulb className="text-blue-600" />
                AI学習アドバイス
              </h4>
              {loadingAnalysis ? (
                <div className="text-gray-600">AIが詳細分析中...</div>
              ) : (
                <p className="text-gray-700 whitespace-pre-line">{aiAnalysis}</p>
              )}
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleReset}
                className="flex-1 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-semibold transition-all"
              >
                メニューに戻る
              </button>
              <button
                onClick={() => handleStartCategory(selectedCategory)}
                className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition-all"
              >
                もう一度挑戦
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 全体分析画面
  if (screen === 'overallAnalysis') {
    const totalQuestions = Object.values(allResults).reduce((sum, r) => sum + r.total, 0);
    const totalCorrect = Object.values(allResults).reduce((sum, r) => sum + r.correct, 0);
    const overallPercentage = Math.round((totalCorrect / totalQuestions) * 100);

    const chartData = Object.entries(allResults).map(([id, data]) => ({
      name: data.name.replace(/大問\d+：/, ''),
      正答率: Math.round((data.correct / data.total) * 100)
    }));

    const sortedByAccuracy = [...Object.entries(allResults)].sort((a, b) => 
      (b[1].correct / b[1].total) - (a[1].correct / a[1].total)
    );
    const topCategories = sortedByAccuracy.slice(0, 3);
    const weakCategories = sortedByAccuracy.slice(-3).reverse();

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h1 className="text-2xl font-bold text-indigo-700 mb-4">全体学習分析</h1>
            
            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-6 mb-6">
              <div className="text-5xl font-bold text-purple-600 mb-2">{overallPercentage}点</div>
              <div className="text-gray-700">全体正答率: {totalCorrect} / {totalQuestions} 問</div>
            </div>

            <div className="mb-6">
              <h4 className="text-lg font-semibold mb-4">カテゴリー別正答率</h4>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Bar dataKey="正答率" fill="#6366f1" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded">
                <h4 className="font-semibold text-green-800 mb-3">💪 得意分野 TOP3</h4>
                <div className="space-y-2">
                  {topCategories.map(([id, data]) => (
                    <div key={id} className="text-sm">
                      <div className="flex justify-between">
                        <span>{data.name}</span>
                        <span className="font-semibold text-green-700">
                          {Math.round((data.correct / data.total) * 100)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded">
                <h4 className="font-semibold text-red-800 mb-3">📚 復習が必要な分野 TOP3</h4>
                <div className="space-y-2">
                  {weakCategories.map(([id, data]) => (
                    <div key={id} className="text-sm">
                      <div className="flex justify-between">
                        <span>{data.name}</span>
                        <span className="font-semibold text-red-700">
                          {Math.round((data.correct / data.total) * 100)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-purple-50 border-l-4 border-purple-400 p-6 mb-6 rounded">
              <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <Lightbulb className="text-purple-600" />
                AI総合学習アドバイス
              </h4>
              {loadingAnalysis ? (
                <div className="text-gray-600">AIが総合分析中...</div>
              ) : (
                <p className="text-gray-700 whitespace-pre-line">{aiAnalysis}</p>
              )}
            </div>

            <button
              onClick={handleReset}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition-all"
            >
              メニューに戻る
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default GeographyApp;
