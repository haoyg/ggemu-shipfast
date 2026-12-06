import type { Locale } from '#/lib/ggemu'

import { formatCopy } from '#/lib/i18n'
import { siteConfig } from '#/lib/site-config'

export type LegalCopy = {
  eyebrow: string
  title: string
  description: string
  intro: string
  sections: Array<{
    title: string
    body: string
    links?: Array<{ href: string; label: string }>
  }>
}

export type RemovalCopy = {
  eyebrow: string
  title: string
  description: string
  intro: string
  requirementsTitle: string
  requirements: string[]
  processTitle: string
  process: string
  contactLabel: string
}

export type AboutCopy = {
  eyebrow: string
  title: string
  description: string
  keywords: string
  intro: string
  platformTitle: string
  /** A `{platforms}` placeholder that is filled in with the supported platform names. */
  platformBody: string
  sections: Array<{ title: string; body: string }>
}

export type AboutPageCopy = AboutCopy & {
  provider: { body: string; title: string }
}

export const privacyCopies: Record<Exclude<Locale, 'fr' | 'de' | 'it'>, LegalCopy> = {
  es: {
  "eyebrow": "Información legal",
  "title": "Política de privacidad",
  "description": "Consulta cómo POKOPIE puede recopilar, utilizar y conservar información, usar cookies y almacenamiento, trabajar con servicios de terceros y atender solicitudes de privacidad.",
  "intro": "Esta política explica cómo se trata la información de los visitantes. Es información general y puede actualizarse.",
  "sections": [
    {
      "title": "Información recopilada",
      "body": "Podemos recopilar el tipo de navegador, dispositivo, páginas visitadas, páginas de referencia y actividad aproximada. La información de los mensajes enviados al responsable se utiliza para atender y responder consultas."
    },
    {
      "title": "Uso de la información",
      "body": "Utilizamos la información para operar el sitio, mejorar el rendimiento, comprender tendencias de uso, prevenir abusos, responder solicitudes y mantener la seguridad y fiabilidad."
    },
    {
      "title": "Cookies y tecnologías similares",
      "body": "Las cookies y el almacenamiento local pueden recordar preferencias, facilitar análisis y mejorar la navegación. Puedes gestionar las cookies en el navegador; desactivar el almacenamiento puede afectar algunas funciones."
    },
    {
      "title": "Servicios de terceros",
      "body": "Los servicios de alojamiento, análisis, publicidad, contenido integrado o distribución de juegos pueden tratar información según sus propias políticas y condiciones."
    },
    {
      "title": "Publicidad y análisis de Google",
      "body": "Podemos utilizar Google AdSense y Google Analytics. Google y sus socios pueden usar cookies, balizas web, direcciones IP, identificadores de dispositivos, páginas visitadas y visitas anteriores a este u otros sitios para ofrecer y medir publicidad. Google aplica las opciones de consentimiento correspondientes a la personalización de anuncios.",
      "links": [
        {
          "href": "https://policies.google.com/technologies/partner-sites",
          "label": "Cómo utiliza Google la información de sus socios"
        },
        {
          "href": "https://adssettings.google.com/",
          "label": "Configuración de anuncios de Google"
        }
      ]
    },
    {
      "title": "Publicidad de Adsterra",
      "body": "Podemos usar Adsterra para anuncios nativos. Adsterra y sus socios pueden tratar direcciones IP, datos del dispositivo y navegador, páginas visitadas, impresiones e interacciones y usar cookies conforme a sus políticas para ofrecer, medir y proteger la publicidad.",
      "links": [
        {
          "href": "https://adsterra.com/privacy-policy-managed/",
          "label": "Política de privacidad de Adsterra"
        }
      ]
    },
    {
      "title": "Conservación de datos",
      "body": "Conservamos la información durante el tiempo razonablemente necesario para fines operativos, legales, de seguridad o de asistencia. El plazo depende del tipo de información y del motivo de su tratamiento."
    },
    {
      "title": "Contacto",
      "body": "Puedes enviar preguntas sobre privacidad, solicitudes de corrección o eliminación mediante los datos de contacto publicados en el sitio."
    }
  ]
},
  pt: {
  "eyebrow": "Informações legais",
  "title": "Política de privacidade",
  "description": "Consulte como o POKOPIE pode coletar, usar e reter informações, utilizar cookies e armazenamento local, trabalhar com terceiros e responder a pedidos de privacidade.",
  "intro": "Esta política explica o tratamento das informações dos visitantes. É uma orientação geral e pode ser atualizada.",
  "sections": [
    {
      "title": "Informações coletadas",
      "body": "Podemos coletar tipo de navegador, dispositivo, páginas visitadas, páginas de origem e atividade aproximada. As informações das mensagens enviadas ao responsável são usadas para atendimento e resposta."
    },
    {
      "title": "Uso das informações",
      "body": "Usamos as informações para operar o site, melhorar o desempenho, entender tendências de uso, prevenir abusos, responder solicitações e manter a segurança e confiabilidade."
    },
    {
      "title": "Cookies e tecnologias semelhantes",
      "body": "Cookies e armazenamento local podem lembrar preferências, apoiar análises e melhorar a navegação. Você pode controlar cookies no navegador; desativar o armazenamento pode afetar algumas funções."
    },
    {
      "title": "Serviços de terceiros",
      "body": "Serviços de hospedagem, análise, publicidade, conteúdo incorporado ou distribuição de jogos podem tratar informações conforme suas próprias políticas e termos."
    },
    {
      "title": "Publicidade e análise do Google",
      "body": "Podemos usar Google AdSense e Google Analytics. O Google e seus parceiros podem usar cookies, web beacons, endereços IP, identificadores de dispositivos, páginas visitadas e visitas anteriores a este ou outros sites para fornecer e medir publicidade. O Google aplica as escolhas de consentimento pertinentes à personalização de anúncios.",
      "links": [
        {
          "href": "https://policies.google.com/technologies/partner-sites",
          "label": "Como o Google usa informações de parceiros"
        },
        {
          "href": "https://adssettings.google.com/",
          "label": "Configurações de anúncios do Google"
        }
      ]
    },
    {
      "title": "Publicidade da Adsterra",
      "body": "Podemos usar a Adsterra para anúncios nativos. A Adsterra e seus parceiros podem tratar endereços IP, dados do dispositivo e navegador, páginas visitadas, impressões e interações e usar cookies conforme suas políticas para fornecer, medir e proteger a publicidade.",
      "links": [
        {
          "href": "https://adsterra.com/privacy-policy-managed/",
          "label": "Política de privacidade da Adsterra"
        }
      ]
    },
    {
      "title": "Retenção de dados",
      "body": "Retemos informações pelo tempo razoavelmente necessário para fins operacionais, legais, de segurança ou suporte. O prazo depende do tipo de informação e da finalidade do tratamento."
    },
    {
      "title": "Contato",
      "body": "Envie dúvidas de privacidade, pedidos de correção ou remoção pelos dados de contato publicados no site."
    }
  ]
},
  'zh-TW': {
    eyebrow: '法律',
    title: '隱私政策｜資料、Cookie、分析與廣告說明｜POKOPIE',
    description: '瞭解 POKOPIE 可能收集哪些瀏覽器、裝置、訪問頁面與來源頁面等基礎技術資訊，以及這些資訊如何用於網站營運、效能改善、防止濫用和回覆請求。頁面亦說明 Cookie、本機儲存、Google 廣告與分析、Adsterra 等第三方服務可能如何處理資訊，並列出資料保留原則、廣告設定和隱私問題的聯絡方式，方便訪客在使用網站前查閱。',
    intro:
      '本隱私政策說明訪客使用本網站時，信息可能如何被收集、使用和處理。該說明用於提供一般信息，並可能不定期更新。',
    sections: [
      {
        title: '收集的信息',
        body:
          '本網站可能收集瀏覽器類型、設備信息、訪問頁面、來源頁面和大致使用活動等基礎技術信息。如果用戶聯繫網站運營者，消息中提供的信息也可能用於支持和回覆。',
      },
      {
        title: '信息用途',
        body:
          '信息可能用於運營網站、提升性能、瞭解整體使用趨勢、防止濫用、回覆請求，並維護服務的安全性和穩定性。',
      },
      {
        title: 'Cookie 和類似技術',
        body:
          '本網站可能使用 Cookie、本地存儲或類似技術來記住偏好、支持分析並改善瀏覽體驗。用戶可以通過瀏覽器設置控制 Cookie，但禁用存儲後部分功能可能無法按預期工作。',
      },
      {
        title: '第三方服務',
        body:
          '本網站可能使用第三方服務進行託管、分析、廣告、嵌入內容或遊戲交付。這些服務提供方可能會按照其隱私政策和條款處理信息。',
      },
      {
        title: 'Google 廣告與分析',
        body:
          '本網站可能使用 Google AdSense 和 Google Analytics。Google 及其合作伙伴可能因提供廣告和衡量服務而放置或讀取 Cookie，並使用網絡信標、IP 地址、設備標識符、訪問頁面以及此前訪問本網站或其他網站的信息。Google 會根據適用的同意選擇決定是否使用數據進行廣告個性化。',
        links: [
          {
            href: 'https://policies.google.com/technologies/partner-sites',
            label: '瞭解 Google 如何使用合作伙伴網站提供的信息',
          },
          {
            href: 'https://adssettings.google.com/',
            label: '管理 Google 廣告設置',
          },
        ],
      },
      {
        title: 'Adsterra 廣告',
        body:
          '本網站可能使用 Adsterra 展示原生廣告。Adsterra 及其廣告合作方可能處理 IP 地址、設備和瀏覽器信息、訪問頁面、廣告展示與互動數據，並可能按照其政策使用 Cookie 或類似技術來投放、衡量和保護廣告。',
        links: [
          {
            href: 'https://adsterra.com/privacy-policy-managed/',
            label: '查看 Adsterra 隱私政策',
          },
        ],
      },
      {
        title: '數據保留',
        body:
          '信息僅會在運營、法律、安全或支持目的合理需要的期限內保留。保留期限可能因信息類型和處理原因而異。',
      },
      {
        title: '聯繫我們',
        body:
          '用戶可以使用網站公佈的聯繫方式，就隱私問題、更正請求或移除請求聯繫網站運營者。',
      },
    ],
  },
  ko: {
    eyebrow: '법적 안내', title: '개인정보 처리방침 | 데이터, 쿠키 및 광고 안내 | POKOPIE', description: 'POKOPIE가 브라우저 종류, 기기 정보, 방문 페이지와 문의 내용을 수집할 수 있는 경우와 사이트 운영, 성능 개선, 보안 및 지원에 사용하는 방식을 확인하세요. 쿠키와 로컬 저장소, Google 광고 및 분석, Adsterra 같은 외부 서비스, 데이터 보관 기준, 광고 설정 및 개인정보 문의 방법도 안내합니다.',
    intro: '방문자가 이 웹사이트를 이용할 때 정보가 수집, 이용 및 처리될 수 있는 방식을 설명합니다. 일반적인 안내이며 수시로 업데이트될 수 있습니다.',
    sections: [
      { title: '수집되는 정보', body: '브라우저 종류, 기기 정보, 방문 페이지, 유입 페이지와 대략적인 이용 활동 등 기본 기술 정보를 수집할 수 있습니다. 운영자에게 문의한 경우 메시지에 제공된 정보도 지원과 응답을 위해 처리될 수 있습니다.' },
      { title: '정보 이용 목적', body: '정보는 웹사이트 운영, 성능 개선, 전반적인 이용 동향 파악, 악용 방지, 요청 응답 및 서비스의 안전성과 신뢰성 유지를 위해 이용될 수 있습니다.' },
      { title: '쿠키 및 유사 기술', body: '웹사이트는 쿠키, 로컬 저장소 또는 유사한 브라우저 기술을 사용할 수 있습니다. 광고, 분석 또는 삽입 콘텐츠를 제공하는 제삼자 서비스는 자체 개인정보 처리방침과 약관에 따라 유사 기술을 사용할 수도 있습니다.' },
      { title: 'Google 광고 및 분석', body: '웹사이트는 Google AdSense와 Google Analytics를 사용할 수 있습니다. Google과 파트너는 광고 제공 및 측정을 위해 쿠키를 저장하거나 읽고 웹 비콘, IP 주소, 기기 식별자, 방문 페이지 및 이 웹사이트나 다른 웹사이트의 이전 방문 정보를 사용할 수 있습니다. Google은 광고 개인화에 데이터를 사용할 수 있는지 결정할 때 해당 동의 선택을 적용합니다.', links: [
        { href: 'https://policies.google.com/technologies/partner-sites', label: 'Google의 파트너 사이트 정보 이용 방식' },
        { href: 'https://adssettings.google.com/', label: 'Google 광고 설정 관리' },
      ] },
      { title: 'Adsterra 광고', body: '웹사이트는 네이티브 광고를 표시하기 위해 Adsterra를 사용할 수 있습니다. Adsterra와 광고 파트너는 IP 주소, 기기 및 브라우저 정보, 방문 페이지, 광고 노출과 상호작용 데이터를 처리할 수 있으며, 자체 정책에 따라 쿠키 또는 유사 기술을 광고 제공, 측정 및 보호에 사용할 수 있습니다.', links: [{ href: 'https://adsterra.com/privacy-policy-managed/', label: 'Adsterra 개인정보 처리방침' }] },
      { title: '정보 보관', body: '운영, 법률, 보안 또는 지원 목적상 합리적으로 필요한 기간 동안만 정보를 보관합니다. 정보 종류와 처리 이유에 따라 보관 기간이 다를 수 있습니다.' },
      { title: '문의', body: '웹사이트에 제공된 연락처로 개인정보 관련 질문, 정정 또는 삭제 요청을 운영자에게 보낼 수 있습니다.' },
    ],
  },
  'zh-CN': {
    eyebrow: '法律',
    title: '隐私政策｜数据、Cookie、分析与广告说明｜POKOPIE',
    description: '了解 POKOPIE 可能收集哪些浏览器、设备、访问页面和来源页面等基础技术信息，以及这些信息如何用于网站运营、性能改进、防止滥用和回复请求。页面还说明 Cookie、本地存储、Google 广告与分析、Adsterra 等第三方服务可能如何处理信息，并列出数据保留原则、广告设置入口和隐私问题的联系方式，方便访客在使用网站前核对相关安排。',
    intro:
      '本隐私政策说明访客使用本网站时，信息可能如何被收集、使用和处理。该说明用于提供一般信息，并可能不定期更新。',
    sections: [
      {
        title: '收集的信息',
        body:
          '本网站可能收集浏览器类型、设备信息、访问页面、来源页面和大致使用活动等基础技术信息。如果用户联系网站运营者，消息中提供的信息也可能用于支持和回复。',
      },
      {
        title: '信息用途',
        body:
          '信息可能用于运营网站、提升性能、了解整体使用趋势、防止滥用、回复请求，并维护服务的安全性和稳定性。',
      },
      {
        title: 'Cookie 和类似技术',
        body:
          '本网站可能使用 Cookie、本地存储或类似技术来记住偏好、支持分析并改善浏览体验。用户可以通过浏览器设置控制 Cookie，但禁用存储后部分功能可能无法按预期工作。',
      },
      {
        title: '第三方服务',
        body:
          '本网站可能使用第三方服务进行托管、分析、广告、嵌入内容或游戏交付。这些服务提供方可能会按照其隐私政策和条款处理信息。',
      },
      {
        title: 'Google 广告与分析',
        body:
          '本网站可能使用 Google AdSense 和 Google Analytics。Google 及其合作伙伴可能因提供广告和衡量服务而放置或读取 Cookie，并使用网络信标、IP 地址、设备标识符、访问页面以及此前访问本网站或其他网站的信息。Google 会根据适用的同意选择决定是否使用数据进行广告个性化。',
        links: [
          {
            href: 'https://policies.google.com/technologies/partner-sites',
            label: '了解 Google 如何使用合作伙伴网站提供的信息',
          },
          {
            href: 'https://adssettings.google.com/',
            label: '管理 Google 广告设置',
          },
        ],
      },
      {
        title: 'Adsterra 广告',
        body:
          '本网站可能使用 Adsterra 展示原生广告。Adsterra 及其广告合作方可能处理 IP 地址、设备和浏览器信息、访问页面、广告展示与互动数据，并可能按照其政策使用 Cookie 或类似技术来投放、衡量和保护广告。',
        links: [
          {
            href: 'https://adsterra.com/privacy-policy-managed/',
            label: '查看 Adsterra 隐私政策',
          },
        ],
      },
      {
        title: '数据保留',
        body:
          '信息仅会在运营、法律、安全或支持目的合理需要的期限内保留。保留期限可能因信息类型和处理原因而异。',
      },
      {
        title: '联系我们',
        body:
          '用户可以使用网站公布的联系方式，就隐私问题、更正请求或移除请求联系网站运营者。',
      },
    ],
  },
  en: {
    eyebrow: 'Legal',
    title: 'Privacy Policy | Data, Cookies & Advertising | POKOPIE',
    description:
      'Read how POKOPIE may collect and use technical information, cookies and local storage, work with advertising or analytics providers, retain data, and answer privacy requests.',
    intro:
      'This Privacy Policy explains how information may be collected, used, and handled when visitors use this website. It is intended as general information and may be updated from time to time.',
    sections: [
      {
        title: 'Information collected',
        body:
          'The website may collect basic technical information such as browser type, device information, pages visited, referring pages, and approximate usage activity. If users contact the site operator, the information provided in that message may also be processed for support and response purposes.',
      },
      {
        title: 'How information is used',
        body:
          'Information may be used to operate the website, improve performance, understand general usage trends, prevent abuse, respond to requests, and maintain the safety and reliability of the service.',
      },
      {
        title: 'Cookies and similar technologies',
        body:
          'Cookies, local storage, or similar technologies may be used to remember preferences, support analytics, and improve the browsing experience. Users can control cookies through browser settings, although some features may not work as expected if storage is disabled.',
      },
      {
        title: 'Third-party services',
        body:
          'The website may use third-party services for hosting, analytics, advertising, embedded content, or game delivery. These providers may process information according to their own privacy policies and terms.',
      },
      {
        title: 'Google advertising and analytics',
        body:
          'The website may use Google AdSense and Google Analytics. Google and its partners may place or read cookies and use web beacons, IP addresses, device identifiers, pages visited, and information from prior visits to this or other websites to provide and measure advertising. Google uses applicable consent choices to determine whether data may be used for ad personalization.',
        links: [
          {
            href: 'https://policies.google.com/technologies/partner-sites',
            label: 'How Google uses information from partner sites',
          },
          {
            href: 'https://adssettings.google.com/',
            label: 'Manage Google ad settings',
          },
        ],
      },
      {
        title: 'Adsterra advertising',
        body:
          'The website may use Adsterra to display native advertising. Adsterra and its advertising partners may process IP addresses, device and browser information, pages visited, ad impressions, and interaction data, and may use cookies or similar technologies according to their policies to deliver, measure, and protect advertising.',
        links: [
          {
            href: 'https://adsterra.com/privacy-policy-managed/',
            label: 'Read the Adsterra Privacy Policy',
          },
        ],
      },
      {
        title: 'Data retention',
        body:
          'Information is retained only as long as reasonably necessary for operational, legal, security, or support purposes. Retention periods may vary depending on the type of information and the reason it is processed.',
      },
      {
        title: 'Contact',
        body:
          'Users may contact the site operator with privacy questions, correction requests, or removal requests using the contact details provided on the website.',
      },
    ],
  },
  ja: {
    eyebrow: '法的情報',
    title: 'プライバシーポリシー｜データ・Cookie・広告について｜POKOPIE',
    description:
      'POKOPIE がブラウザー、端末、閲覧ページ、問い合わせ内容などの情報を収集する場合と、サイト運営、性能改善、安全対策、サポートに利用する方法を確認できます。Cookie、ローカルストレージ、Google の広告と分析、Adsterra などの第三者サービス、データ保持期間、広告設定、プライバシーに関する訂正・削除依頼の連絡方法についても説明します。',
    intro:
      'このプライバシーポリシーは、訪問者が本サイトを利用する際に情報がどのように収集、利用、処理される可能性があるかを説明します。一般的な情報として提供され、必要に応じて更新されます。',
    sections: [
      {
        title: '収集される情報',
        body:
          '本サイトは、ブラウザーの種類、端末情報、閲覧ページ、参照元ページ、おおよその利用状況などの基本的な技術情報を収集する場合があります。ユーザーが運営者に連絡した場合、そのメッセージ内の情報もサポートや返信のために処理されることがあります。',
      },
      {
        title: '情報の利用目的',
        body:
          '情報は、サイト運営、パフォーマンス改善、一般的な利用傾向の把握、不正利用の防止、問い合わせ対応、サービスの安全性と信頼性の維持に利用される場合があります。',
      },
      {
        title: 'Cookie と類似技術',
        body:
          '本サイトでは、設定の保存、分析のサポート、閲覧体験の改善のために Cookie、ローカルストレージ、または類似技術を使用する場合があります。ブラウザー設定で Cookie を管理できますが、無効にすると一部機能が正常に動作しないことがあります。',
      },
      {
        title: '第三者サービス',
        body:
          '本サイトは、ホスティング、分析、広告、埋め込みコンテンツ、ゲーム配信のために第三者サービスを利用する場合があります。これらの提供者は、それぞれのプライバシーポリシーと規約に従って情報を処理することがあります。',
      },
      {
        title: 'Google の広告と分析',
        body:
          '本サイトは Google AdSense および Google Analytics を利用する場合があります。Google とそのパートナーは、広告の配信と測定のために Cookie の保存や読み取りを行い、ウェブビーコン、IP アドレス、端末識別子、閲覧ページ、本サイトまたは他のサイトへの過去のアクセス情報を使用する場合があります。広告のパーソナライズにデータを利用できるかどうかは、適用される同意設定に従って判断されます。',
        links: [
          {
            href: 'https://policies.google.com/technologies/partner-sites',
            label: 'Google によるパートナーサイト情報の利用について',
          },
          {
            href: 'https://adssettings.google.com/',
            label: 'Google 広告設定を管理',
          },
        ],
      },
      {
        title: 'Adsterra 広告',
        body:
          '本サイトはネイティブ広告の表示に Adsterra を利用する場合があります。Adsterra および広告パートナーは、広告の配信、測定、保護のため、IP アドレス、端末やブラウザーの情報、閲覧ページ、広告表示、操作データを処理し、それぞれのポリシーに従って Cookie または類似技術を使用する場合があります。',
        links: [
          {
            href: 'https://adsterra.com/privacy-policy-managed/',
            label: 'Adsterra のプライバシーポリシーを見る',
          },
        ],
      },
      {
        title: 'データ保持',
        body:
          '情報は、運営、法的対応、セキュリティ、サポートの目的で合理的に必要な期間のみ保持されます。保持期間は情報の種類や処理理由によって異なります。',
      },
      {
        title: 'お問い合わせ',
        body:
          'プライバシーに関する質問、修正依頼、削除依頼は、サイトに掲載されている連絡先から運営者へお問い合わせください。',
      },
    ],
  },
}

export const termsCopies: Record<Exclude<Locale, 'fr' | 'de' | 'it'>, LegalCopy> = {
  es: {
  "eyebrow": "Información legal",
  "title": "Condiciones de uso | Reglas y responsabilidades | POKOPIE",
  "description": "Consulta las condiciones de POKOPIE sobre uso personal y legal, disponibilidad de juegos, responsabilidad del usuario, propiedad intelectual, garantías y cambios futuros.",
  "intro": "Al acceder y utilizar el sitio, aceptas estas condiciones y las leyes aplicables.",
  "sections": [
    {
      "title": "Uso del sitio",
      "body": "El sitio permite navegación y juego personales, legales y no comerciales. No debes abusar del servicio, interferir en su funcionamiento, intentar accesos no autorizados ni utilizar automatización que perjudique su disponibilidad o rendimiento."
    },
    {
      "title": "Contenido de juegos",
      "body": "La información, imágenes y juegos pueden proceder de usuarios, terceros o fuentes públicas. Su disponibilidad puede cambiar sin aviso y no se garantiza el funcionamiento en todos los navegadores, dispositivos o regiones."
    },
    {
      "title": "Responsabilidad del usuario",
      "body": "Debes cumplir las leyes aplicables y asegurarte de que tu uso está permitido en tu ubicación. Deja de usar cualquier contenido al que no tengas permiso de acceder."
    },
    {
      "title": "Propiedad intelectual",
      "body": "Las marcas, títulos, imágenes y materiales pertenecen a sus respectivos propietarios. El acceso al sitio no transfiere su propiedad ni concede derechos adicionales."
    },
    {
      "title": "Sin garantías",
      "body": "El servicio se ofrece tal como está y según disponibilidad, sin garantizar funcionamiento continuo, ausencia de errores, seguridad o compatibilidad con todos los dispositivos y navegadores."
    },
    {
      "title": "Cambios de condiciones",
      "body": "Las condiciones pueden actualizarse. Si continúas utilizando el sitio tras la publicación de cambios, las condiciones actualizadas se aplicarán a tu uso futuro."
    }
  ]
},
  pt: {
  "eyebrow": "Informações legais",
  "title": "Termos de uso | Regras e responsabilidades | POKOPIE",
  "description": "Consulte os termos do POKOPIE sobre uso pessoal e legal, disponibilidade dos jogos, responsabilidade do usuário, propriedade intelectual, garantias e futuras alterações.",
  "intro": "Ao acessar e utilizar o site, você concorda com estes termos e as leis aplicáveis.",
  "sections": [
    {
      "title": "Uso do site",
      "body": "O site permite navegação e jogos pessoais, legais e não comerciais. Não abuse do serviço, interfira em seu funcionamento, tente acessos não autorizados nem use automação que prejudique sua disponibilidade ou desempenho."
    },
    {
      "title": "Conteúdo dos jogos",
      "body": "Informações, imagens e jogos podem vir de usuários, terceiros ou fontes públicas. A disponibilidade pode mudar sem aviso e o funcionamento não é garantido em todos os navegadores, dispositivos ou regiões."
    },
    {
      "title": "Responsabilidade do usuário",
      "body": "Cumpra as leis aplicáveis e verifique se seu uso é permitido em sua localização. Pare de usar qualquer conteúdo ao qual não tenha permissão de acesso."
    },
    {
      "title": "Propriedade intelectual",
      "body": "Marcas, títulos, imagens e materiais pertencem aos respectivos proprietários. O acesso ao site não transfere propriedade nem concede direitos adicionais."
    },
    {
      "title": "Sem garantias",
      "body": "O serviço é oferecido como está e conforme disponibilidade, sem garantir funcionamento contínuo, ausência de erros, segurança ou compatibilidade com todos os dispositivos e navegadores."
    },
    {
      "title": "Alterações dos termos",
      "body": "Os termos podem ser atualizados. Se você continuar usando o site após a publicação das alterações, os termos atualizados serão aplicados ao uso futuro."
    }
  ]
},
  'zh-TW': {
    eyebrow: '法律',
    title: '服務條款｜網站使用規則與使用者責任｜POKOPIE',
    description: '閱讀 POKOPIE 的網站使用條款，瞭解個人、合法及非商業用途的基本規則，以及禁止干擾服務、未經授權訪問或損害網站可用性的行為。頁面亦說明遊戲資訊與可玩內容的來源和可用性可能變化、使用者遵守所在地法律的責任、商標與素材的權利歸屬、服務按現狀提供且不保證所有裝置相容，以及條款更新後繼續使用網站所代表的含義。',
    intro:
      '本服務條款說明訪問和使用本網站的基本規則。使用本網站即表示用戶同意遵守這些條款以及適用法律。',
    sections: [
      {
        title: '網站使用',
        body:
          '用戶可以出於個人、合法和非商業目的訪問本網站、瀏覽內容和遊玩遊戲。用戶不得濫用網站、干擾網站運行、嘗試未經授權的訪問，或以損害可用性和性能的方式使用自動化系統。',
      },
      {
        title: '遊戲內容',
        body:
          '遊戲信息、媒體和可遊玩內容可能由用戶、第三方或公開來源提供。可用性可能隨時變化，並非每款遊戲都能在所有瀏覽器、設備或地區正常運行。',
      },
      {
        title: '用戶責任',
        body:
          '用戶有責任遵守適用法律，並確保其在所在地使用本網站的行為是合規且適當的。如果用戶無權訪問某些內容，應停止使用相關內容。',
      },
      {
        title: '知識產權',
        body:
          '所有商標、遊戲名稱、圖片、媒體和相關材料均歸其各自權利人所有。本網站內容不轉讓所有權，也不授予普通網站訪問之外的任何權利。',
      },
      {
        title: '無保證',
        body:
          '本網站按現狀和可用狀態提供。不保證網站一定持續可用、無錯誤、安全，或兼容所有設備和瀏覽器。',
      },
      {
        title: '條款變更',
        body:
          '這些條款可能會不定期更新。變更發佈後繼續使用本網站，即表示更新後的條款適用於後續使用。',
      },
    ],
  },
  ko: {
    eyebrow: '법적 안내', title: '이용약관 | 사이트 이용 규칙과 사용자 책임 | POKOPIE', description: 'POKOPIE를 개인적이고 합법적인 비상업적 목적으로 이용할 때 적용되는 규칙을 확인하세요. 운영 방해, 무단 접근과 성능을 해치는 자동화는 허용되지 않습니다. 게임 제공 여부, 사용자의 법률 준수 책임, 자료의 권리 귀속, 기기 호환성과 서비스 보증 제한, 약관 변경 조건도 설명합니다.',
    intro: '이 약관은 웹사이트 접근과 이용에 관한 기본 규칙을 설명합니다. 웹사이트를 이용하면 본 약관과 적용 법률을 준수하는 데 동의한 것으로 봅니다.',
    sections: [
      { title: '웹사이트 이용', body: '개인적이고 합법적인 비상업적 탐색과 게임 플레이를 위해 이용할 수 있습니다. 웹사이트 오용, 운영 방해, 무단 접근 시도 또는 가용성과 성능을 해치는 자동화 시스템 사용은 금지됩니다.' },
      { title: '게임 콘텐츠', body: '게임 정보, 미디어 및 플레이 가능한 콘텐츠는 사용자, 제삼자 또는 공개된 출처에서 제공될 수 있습니다. 이용 가능 여부는 예고 없이 변경될 수 있으며 모든 게임이 모든 브라우저, 기기 또는 지역에서 작동하는 것은 아닙니다.' },
      { title: '사용자 책임', body: '사용자는 적용 법률을 준수하고 자신의 지역에서 웹사이트 이용이 적절한지 확인할 책임이 있습니다. 접근 권한이 없는 콘텐츠의 이용은 중단해야 합니다.' },
      { title: '지식재산권', body: '모든 상표, 게임 이름, 이미지, 미디어와 관련 자료는 각 권리자에게 귀속됩니다. 웹사이트는 소유권을 이전하거나 일반적인 웹사이트 접근 이외의 권리를 부여하지 않습니다.' },
      { title: '보증 없음', body: '웹사이트는 현재 상태와 제공 가능한 상태로 제공됩니다. 지속적인 가용성, 오류 없음, 보안 또는 모든 기기와 브라우저의 호환성을 보증하지 않습니다.' },
      { title: '약관 변경', body: '약관은 수시로 업데이트될 수 있습니다. 변경 내용 게시 후 계속 이용하면 이후 이용에 업데이트된 약관이 적용됩니다.' },
    ],
  },
  'zh-CN': {
    eyebrow: '法律',
    title: '服务条款｜网站使用规则与用户责任｜POKOPIE',
    description: '阅读 POKOPIE 的网站使用条款，了解个人、合法和非商业用途的基本规则，以及禁止干扰服务、未经授权访问或损害网站可用性的行为。页面还说明游戏信息和可玩内容的来源与可用性可能变化、用户遵守所在地法律的责任、商标和素材的权利归属、服务按现状提供且不保证所有设备兼容，以及条款更新后继续使用网站所代表的含义。',
    intro:
      '本服务条款说明访问和使用本网站的基本规则。使用本网站即表示用户同意遵守这些条款以及适用法律。',
    sections: [
      {
        title: '网站使用',
        body:
          '用户可以出于个人、合法和非商业目的访问本网站、浏览内容和游玩游戏。用户不得滥用网站、干扰网站运行、尝试未经授权的访问，或以损害可用性和性能的方式使用自动化系统。',
      },
      {
        title: '游戏内容',
        body:
          '游戏信息、媒体和可游玩内容可能由用户、第三方或公开来源提供。可用性可能随时变化，并非每款游戏都能在所有浏览器、设备或地区正常运行。',
      },
      {
        title: '用户责任',
        body:
          '用户有责任遵守适用法律，并确保其在所在地使用本网站的行为是合规且适当的。如果用户无权访问某些内容，应停止使用相关内容。',
      },
      {
        title: '知识产权',
        body:
          '所有商标、游戏名称、图片、媒体和相关材料均归其各自权利人所有。本网站内容不转让所有权，也不授予普通网站访问之外的任何权利。',
      },
      {
        title: '无保证',
        body:
          '本网站按现状和可用状态提供。不保证网站一定持续可用、无错误、安全，或兼容所有设备和浏览器。',
      },
      {
        title: '条款变更',
        body:
          '这些条款可能会不定期更新。变更发布后继续使用本网站，即表示更新后的条款适用于后续使用。',
      },
    ],
  },
  en: {
    eyebrow: 'Legal',
    title: 'Terms of Service | Use Rules & Responsibilities | POKOPIE',
    description:
      'Review POKOPIE terms covering lawful personal use, game availability, user responsibilities, intellectual property, service limitations, warranties, and future updates.',
    intro:
      'These Terms of Service describe the basic rules for accessing and using this website. By using the website, users agree to follow these terms and any applicable laws.',
    sections: [
      {
        title: 'Use of the website',
        body:
          'Users may access the website for personal, lawful, and non-commercial browsing and gameplay. Users must not misuse the website, interfere with its operation, attempt unauthorized access, or use automated systems in a way that harms availability or performance.',
      },
      {
        title: 'Game content',
        body:
          'Game information, media, and playable content may be provided by users, third parties, or publicly available sources. Availability may change without notice, and not every game may work on every browser, device, or region.',
      },
      {
        title: 'User responsibility',
        body:
          'Users are responsible for complying with applicable laws and for ensuring that their use of the website is appropriate in their location. Users should stop using any content that they are not permitted to access.',
      },
      {
        title: 'Intellectual property',
        body:
          'All trademarks, game titles, images, media, and related materials belong to their respective owners. Nothing on the website transfers ownership or grants rights beyond ordinary website access.',
      },
      {
        title: 'No warranties',
        body:
          'The website is provided on an as-is and as-available basis. No guarantee is made that the website will be uninterrupted, error-free, secure, or compatible with every device or browser.',
      },
      {
        title: 'Changes to these terms',
        body:
          'These terms may be updated from time to time. Continued use of the website after changes are posted means that the updated terms apply to future use.',
      },
    ],
  },
  ja: {
    eyebrow: '法的情報',
    title: '利用規約｜サイト利用ルールとユーザーの責任｜POKOPIE',
    description: 'POKOPIE を個人的、合法的、非商用の目的で利用する際の基本規則を確認できます。運営妨害、無許可アクセス、可用性や性能を損なう自動化は禁止されています。ゲーム情報とプレイ可能なコンテンツの提供状況、利用者が適用法を守る責任、商標や素材の権利帰属、すべての端末での互換性や継続提供を保証しないこと、規約更新後も利用を続ける場合の扱いについて説明します。',
    intro:
      'この利用規約は、本サイトへアクセスし利用するための基本的な規則を説明します。本サイトを利用することで、ユーザーは本規約および適用される法律に従うことに同意します。',
    sections: [
      {
        title: 'サイトの利用',
        body:
          'ユーザーは、個人的、合法的、非商用の閲覧およびゲームプレイ目的で本サイトを利用できます。サイトを不正利用したり、運営を妨害したり、無許可のアクセスを試みたり、可用性や性能を損なう自動化システムを使用してはいけません。',
      },
      {
        title: 'ゲームコンテンツ',
        body:
          'ゲーム情報、メディア、プレイ可能なコンテンツは、ユーザー、第三者、または公開情報源から提供される場合があります。提供状況は予告なく変更されることがあり、すべてのゲームがすべてのブラウザー、端末、地域で動作するとは限りません。',
      },
      {
        title: 'ユーザーの責任',
        body:
          'ユーザーは適用法を遵守し、自身の地域での本サイト利用が適切であることを確認する責任があります。アクセスが許可されていないコンテンツの利用は停止してください。',
      },
      {
        title: '知的財産',
        body:
          'すべての商標、ゲームタイトル、画像、メディア、関連素材は、それぞれの権利者に帰属します。本サイトの内容は所有権を移転するものではなく、通常のサイトアクセスを超える権利を付与するものでもありません。',
      },
      {
        title: '保証の否認',
        body:
          '本サイトは現状有姿かつ提供可能な範囲で提供されます。サイトが中断なく、エラーなく、安全に、またはすべての端末やブラウザーに対応して動作することを保証しません。',
      },
      {
        title: '規約の変更',
        body:
          '本規約は随時更新される場合があります。変更掲載後も本サイトを利用し続ける場合、更新後の規約が今後の利用に適用されます。',
      },
    ],
  },
}

export const removalCopies: Record<Exclude<Locale, 'fr' | 'de' | 'it'>, RemovalCopy> = {
  es: {
  "eyebrow": "Información legal",
  "title": "Revisión de derechos y retirada de contenido",
  "description": "Consulta cómo solicitar a POKOPIE una revisión de derechos o retirada de contenido, qué identificación, URL y autorización debes incluir, y cómo se tramita el aviso.",
  "intro": "Si eres titular de derechos o su representante autorizado y consideras que un contenido infringe tus derechos, envía una solicitud de revisión o retirada con información suficiente.",
  "requirementsTitle": "Incluye en tu solicitud",
  "requirements": [
    "Tu nombre, datos de contacto y autorización para actuar",
    "Identificación de la obra o derecho protegido",
    "La URL exacta de POKOPIE del contenido en disputa",
    "Por qué consideras que el uso no está autorizado",
    "Una declaración de exactitud de la información y de tu autorización para presentar la solicitud"
  ],
  "processTitle": "Qué ocurre después",
  "process": "Confirmaremos la recepción y revisaremos la información. Podemos restringir el contenido durante la revisión y solicitar datos que falten. Las solicitudes repetitivas, fraudulentas o claramente ajenas al asunto pueden no tramitarse.",
  "contactLabel": "Enviar solicitud de revisión o retirada"
},
  pt: {
  "eyebrow": "Informações legais",
  "title": "Revisão de direitos e remoção de conteúdo",
  "description": "Saiba como pedir ao POKOPIE uma revisão de direitos ou remoção de conteúdo, quais dados, URL e autorização incluir e como a notificação será analisada.",
  "intro": "Se você é titular de direitos ou representante autorizado e acredita que um conteúdo viola seus direitos, envie um pedido de revisão ou remoção com informações suficientes.",
  "requirementsTitle": "Inclua no pedido",
  "requirements": [
    "Seu nome, contato e autorização para agir",
    "Identificação da obra ou direito protegido",
    "A URL exata do POKOPIE do conteúdo em disputa",
    "Por que você acredita que o uso não está autorizado",
    "Uma declaração de exatidão das informações e de sua autorização para apresentar o pedido"
  ],
  "processTitle": "O que acontece depois",
  "process": "Confirmaremos o recebimento e analisaremos as informações. Podemos restringir o conteúdo durante a revisão e solicitar dados ausentes. Pedidos repetitivos, fraudulentos ou claramente não relacionados podem não ser processados.",
  "contactLabel": "Enviar pedido de revisão ou remoção"
},
  'zh-TW': {
    eyebrow: '法律',
    title: '版權審核與內容下架｜權利人通知流程｜POKOPIE',
    description: '瞭解權利人或其授權代表如何向 POKOPIE 提交版權審核與內容下架通知。頁面列出申請人姓名和聯絡方式、代理授權、受保護作品或權利、存在爭議內容的準確 URL、認為使用未獲授權的原因，以及資訊真實準確的聲明。亦說明網站收到通知後如何確認、核對資料、視情況限制內容和要求補充資訊，協助提交者一次備齊審核所需材料。',
    intro: '如果您是權利人或其授權代表，並認為 POKOPIE 上的內容侵犯了您的權利，請提交信息完整的審核或下架通知。',
    requirementsTitle: '通知應包含',
    requirements: ['權利人或授權代表的姓名與聯繫方式', '需要保護的作品或權利說明', '存在爭議內容的準確 POKOPIE URL', '您認為該使用未經授權的說明', '信息真實準確且您有權提出申請的聲明'],
    processTitle: '處理流程',
    process: '我們會確認收到通知、核對所提供的信息，並在審核期間視情況限制相關內容。信息不足時，我們可能要求補充材料。重複、欺詐或明顯無關的請求可能不會處理。',
    contactLabel: '發送版權審核或下架通知',
  },
  ko: {
    eyebrow: '법적 안내', title: '저작권 검토 및 콘텐츠 삭제 | 권리자 요청 절차 | POKOPIE', description: '권리자나 대리인이 POKOPIE에 저작권 검토와 콘텐츠 삭제를 요청하는 방법을 확인하세요. 이름과 연락처, 대리 권한, 보호 대상, 문제가 되는 정확한 URL, 무단 이용 사유와 정보 정확성 진술이 필요합니다. 접수 확인, 자료 검토, 콘텐츠 제한과 누락 정보 보완 절차도 안내합니다.',
    intro: '권리자 또는 권한을 가진 대리인으로서 POKOPIE의 콘텐츠가 권리를 침해한다고 판단하는 경우 필요한 정보를 포함한 검토 또는 삭제 요청을 제출하세요.',
    requirementsTitle: '통지에 필요한 정보', requirements: ['이름, 연락처 및 대리 권한', '보호 대상 저작물 또는 권리의 식별 정보', '문제가 되는 콘텐츠의 정확한 POKOPIE URL', '해당 이용이 무단이라고 판단하는 이유', '정보가 정확하고 요청을 제출할 권한이 있다는 진술'],
    processTitle: '처리 절차', process: '통지 수신을 확인하고 제공된 정보를 검토하며, 검토 중 문제가 되는 콘텐츠를 제한할 수 있습니다. 누락된 정보의 보완을 요청할 수 있습니다. 반복적이거나 허위 또는 명백히 관련 없는 통지는 처리하지 않을 수 있습니다.', contactLabel: '저작권 검토 또는 삭제 요청 보내기',
  },
  'zh-CN': {
    eyebrow: '法律',
    title: '版权审核与内容下架｜权利人通知流程｜POKOPIE',
    description: '了解 POKOPIE 如何受理版权通知与内容下架请求。权利人可查看提交渠道，以及通知中需要列出的受保护作品、相关页面地址和联系信息。若由代理人提交，请说明与权利人的关系和授权情况。页面也说明网站收到通知后如何审核与处理，方便提交前核对材料，让站点准确定位需要审查的内容并及时完成后续沟通和处理。',
    intro: '如果您是权利人或其授权代表，并认为 POKOPIE 上的内容侵犯了您的权利，请提交信息完整的审核或下架通知。',
    requirementsTitle: '通知应包含',
    requirements: ['权利人或授权代表的姓名与联系方式', '需要保护的作品或权利说明', '存在争议内容的准确 POKOPIE URL', '您认为该使用未经授权的说明', '信息真实准确且您有权提出申请的声明'],
    processTitle: '处理流程',
    process: '我们会确认收到通知、核对所提供的信息，并在审核期间视情况限制相关内容。信息不足时，我们可能要求补充材料。重复、欺诈或明显无关的请求可能不会处理。',
    contactLabel: '发送版权审核或下架通知',
  },
  en: {
    eyebrow: 'Legal',
    title: 'Copyright Review & Content Removal',
    description: 'Learn how rights holders can request POKOPIE content review or removal, what identity, work, URL and authorization details to include, and how notices are processed.',
    intro: 'If you are a rights holder or an authorized representative and believe content on POKOPIE infringes your rights, send a sufficiently detailed review or removal notice.',
    requirementsTitle: 'Include in your notice',
    requirements: ['Your name, contact details, and authority to act', 'Identification of the protected work or right', 'The exact POKOPIE URL for the disputed content', 'An explanation of why you believe the use is unauthorized', 'A statement that the information is accurate and that you are authorized to submit the request'],
    processTitle: 'What happens next',
    process: 'We acknowledge the notice, review the supplied information, and may restrict the disputed content while the review is pending. We may request missing information. Repetitive, fraudulent, or clearly unrelated notices may not be processed.',
    contactLabel: 'Send a copyright review or removal notice',
  },
  ja: {
    eyebrow: '法的情報',
    title: '著作権審査とコンテンツ削除｜権利者通知の手続き｜POKOPIE',
    description: '権利者または正当に委任された代理人が POKOPIE に著作権審査やコンテンツ削除を依頼する方法を確認できます。通知には、氏名と連絡先、代理権限、保護対象の作品または権利、問題となる正確な URL、利用が無許可だと考える理由、情報が正確で申請権限があることの表明が必要です。受領確認、資料審査、対象コンテンツの制限、不足情報の追加依頼についても説明します。',
    intro: '権利者または正当に委任された代理人として、POKOPIE 上のコンテンツが権利を侵害していると考える場合は、必要な情報を含む審査・削除通知をお送りください。',
    requirementsTitle: '通知に必要な情報',
    requirements: ['氏名、連絡先、代理権限', '保護対象となる作品または権利の特定', '問題となるコンテンツの正確な POKOPIE URL', '利用が無許可だと考える理由', '情報が正確で申請権限があることの表明'],
    processTitle: 'その後の対応',
    process: '通知の受領を確認し、提供された情報を審査します。審査中は必要に応じて対象コンテンツを制限します。不足情報の追加をお願いする場合があります。反復的、虚偽、または明らかに無関係な通知は処理されないことがあります。',
    contactLabel: '著作権審査・削除通知を送信',
  },
}

const supportedPlatforms = [
  'Arcade',
  'Atari Jaguar',
  'DOS',
  'FLASH',
  'Famicom',
  'Game Boy',
  'Game Boy Advance',
  'Game Boy Color',
  'Game Gear',
  'Genesis',
  'HTML5',
  'Java',
  'Master System',
  'Neo Geo Pocket Color',
  'Nintendo 64',
  'Nintendo DS',
  'Nintendo Switch',
  'PC Engine',
  'PlayStation 1',
  'PlayStation Portable',
  'Sega 32X',
  'Sega CD',
  'Sega Genesis',
  'Sega Saturn',
  'Super Famicom',
  'Virtual Boy',
  'WonderSwan',
  'WonderSwan Color',
]

export function getAboutCopies(siteName: string): Record<Locale, AboutCopy> {
  return {
  fr: { eyebrow: 'À propos', title: `À propos de ${siteName} | Jeux rétro dans le navigateur`, description: 'Découvrez le catalogue et les guides de POKOPIE. Consultez les commandes et les appareils compatibles avant de lancer un jeu avec le lecteur GGEMU.', keywords: 'jeux rétro, navigateur', intro: 'Découvrez les jeux classiques et les titres jouables dans votre navigateur.', platformTitle: 'Plateformes', platformBody: `Parcourez ces plateformes : {platforms}. La compatibilité varie selon le jeu.`, sections: [{ title: 'Comment jouer', body: 'Ouvrez une fiche, consultez les commandes et lancez un titre compatible. La langue du jeu dépend de sa version.' }] },
  de: { eyebrow: 'Über uns', title: `Über ${siteName} | Retrospiele im Browser`, description: 'POKOPIE sammelt Retrospiele und Anleitungen für den Browser. Prüfe auf der Spielseite Version, Steuerung und Gerätekompatibilität. GGEMU stellt den Player bereit.', keywords: 'Retrospiele, Browser', intro: 'Entdecke klassische Spiele und Titel für deinen Browser.', platformTitle: 'Plattformen', platformBody: `Durchsuche diese Plattformen: {platforms}. Die Kompatibilität variiert je nach Spiel.`, sections: [{ title: 'So spielst du', body: 'Öffne eine Spielseite, lies die Steuerung und starte einen unterstützten Titel. Die Spielsprache hängt von der Version ab.' }] },
  it: { eyebrow: 'Chi siamo', title: `Informazioni su ${siteName}`, description: 'Scopri il catalogo e le guide di POKOPIE. Prima di avviare un gioco con il lettore GGEMU, controlla la versione, i comandi e la compatibilità del dispositivo.', keywords: 'giochi retrò, giochi nel browser', intro: 'Scopri giochi classici e titoli disponibili direttamente nel browser.', platformTitle: 'Piattaforme', platformBody: `Esplora queste piattaforme: {platforms}. La compatibilità varia in base al gioco.`, sections: [{ title: 'Come giocare', body: 'Apri la scheda di un gioco, controlla i comandi e avvia un titolo compatibile. La lingua del gioco dipende dalla versione disponibile.' }] },
  es: {
  "eyebrow": "Acerca de POKOPIE",
  "title": "Acerca de POKOPIE | Juegos retro en el navegador",
  "description": "Descubre POKOPIE: juegos clásicos de Arcade, NES, SNES, GBA, N64, PS1 y otras plataformas en el navegador. Revisa controles y compatibilidad antes de jugar.",
  "keywords": "juegos retro online, juegos clásicos, juegos en navegador",
  "intro": "POKOPIE facilita la búsqueda y el descubrimiento de juegos clásicos para jugar en el navegador cuando están disponibles.",
  "platformTitle": "Plataformas compatibles",
  "sections": [
    {
      "title": "Qué ofrece el sitio",
      "body": "Explora el catálogo, busca por título, plataforma, género o serie y abre la ficha para iniciar los juegos disponibles."
    },
    {
      "title": "Búsqueda de juegos",
      "body": "Encuentra clásicos de GBA, NES, SNES, PS1, N64, Sega Genesis y Arcade sin descargar una aplicación."
    },
    {
      "title": "Jugar en el navegador",
      "body": "La disponibilidad, el rendimiento y los controles dependen del juego, navegador, dispositivo y conexión."
    },
    {
      "title": "Contenido y disponibilidad",
      "body": "La información, las imágenes y la disponibilidad pueden cambiar. Contacta con el responsable del sitio para informar de errores o solicitar una revisión."
    }
  ],
platformBody: `El catálogo incluye plataformas como {platforms}. La cobertura depende de los datos disponibles y de la compatibilidad del navegador.`
},
  pt: {
  "eyebrow": "Sobre o POKOPIE",
  "title": "Sobre o POKOPIE | Jogos retrô no navegador",
  "description": "Conheça o POKOPIE: jogos clássicos de Arcade, NES, SNES, GBA, N64, PS1 e outras plataformas no navegador. Confira controles e compatibilidade antes de jogar.",
  "keywords": "jogos retrô online, jogos clássicos, jogos no navegador",
  "intro": "O POKOPIE facilita a busca e a descoberta de jogos clássicos para jogar no navegador quando disponíveis.",
  "platformTitle": "Plataformas compatíveis",
  "sections": [
    {
      "title": "O que o site oferece",
      "body": "Explore o catálogo, procure por título, plataforma, gênero ou série e abra a página para iniciar os jogos disponíveis."
    },
    {
      "title": "Busca de jogos",
      "body": "Encontre clássicos de GBA, NES, SNES, PS1, N64, Sega Genesis e Arcade sem baixar um aplicativo."
    },
    {
      "title": "Jogar no navegador",
      "body": "A disponibilidade, o desempenho e os controles dependem do jogo, navegador, dispositivo e conexão."
    },
    {
      "title": "Conteúdo e disponibilidade",
      "body": "As informações, imagens e a disponibilidade podem mudar. Entre em contato com o responsável pelo site para informar erros ou solicitar uma revisão."
    }
  ],
platformBody: `O catálogo inclui plataformas como {platforms}. A cobertura depende dos dados disponíveis e da compatibilidade do navegador.`
},
  'zh-TW': {
      eyebrow: '關於',
      title: `關於 ${siteName}｜瀏覽器復古遊戲網站與平台說明`,
      description: `瞭解 ${siteName}，一個支援 Arcade、Famicom、Game Boy、GBA、Nintendo DS、Nintendo 64、PlayStation 1、Sega Genesis 等平台的瀏覽器復古遊戲網站。頁面說明如何搜尋遊戲、查看按鍵與裝置相容性，並從詳情頁啟動支援的瀏覽器版本。`,
      keywords:
        '經典遊戲在線玩, 復古遊戲在線玩, 街機遊戲在線玩, GBA 在線遊戲, NES 在線遊戲, SNES 在線遊戲, PS1 在線遊戲, N64 在線遊戲, 瀏覽器遊戲, 免下載遊戲',
      intro: `${siteName} 面向想要快速瀏覽、搜索並在瀏覽器裡遊玩經典遊戲的玩家。網站重點是快速發現遊戲、清晰展示遊戲信息，並在可用時直接進入可遊玩版本。`,
      platformTitle: '支持的遊戲平臺',
      platformBody:
        `遊戲庫面向正在搜索經典和復古遊戲的玩家，覆蓋 {platforms} 等平臺。具體覆蓋範圍取決於可用遊戲數據和瀏覽器兼容性。`,
      sections: [
        {
          title: '網站提供什麼',
          body:
            '本網站提供一種基於瀏覽器的方式來發現並在線遊玩經典遊戲。訪客可以瀏覽遊戲庫，按標題、平臺、類型或系列搜索，打開遊戲詳情頁，並直接從瀏覽器啟動可玩的遊戲。',
        },
        {
          title: '遊戲搜索與發現',
          body:
            '目錄圍繞常見搜索需求組織，例如 GBA 在線遊戲、瀏覽器 NES 遊戲、SNES 經典作品、PS1 在線遊戲、N64 遊戲、Sega Genesis 遊戲、街機遊戲和免下載復古遊戲。',
        },
        {
          title: '瀏覽器遊玩',
          body:
            '支持的遊戲設計為從遊戲頁面直接啟動，不需要單獨安裝桌面應用。可用性、性能和控制體驗可能因遊戲、瀏覽器、設備和網絡情況而不同。',
        },
        {
          title: '內容與可用性',
          body:
            '遊戲信息、媒體和可玩狀態可能隨時間變化。如果內容不可用、不準確或需要審核，用戶可以通過公開聯繫方式聯繫網站運營者。',
        },
      ],
    },
  ko: {
      eyebrow: '소개', title: `${siteName} 소개 | 브라우저 레트로 게임 사이트`, description: `${siteName}은 Arcade, NES, SNES, GBA, N64, PS1 등 여러 플랫폼의 클래식 게임을 브라우저에서 찾을 수 있도록 구성된 사이트입니다. 게임 상세 페이지에서 버전, 플레이 방법, 키보드와 게임패드 조작, 기기 호환성을 확인하고 지원되는 플레이어를 시작할 수 있습니다.`, keywords: '레트로 게임, 온라인 클래식 게임, 브라우저 게임',
      intro: `${siteName}은 클래식 게임을 쉽게 탐색하고 검색해 브라우저에서 즐기려는 방문자를 위한 웹사이트입니다. 지원 플랫폼의 게임을 빠르게 찾고, 명확한 게임 정보를 확인하며, 이용 가능한 게임을 시작할 수 있도록 돕습니다.`,
      platformTitle: '지원 게임 플랫폼', platformBody: `{platforms} 등의 플랫폼을 탐색할 수 있습니다. 실제 제공 범위는 이용 가능한 게임 자료와 브라우저 호환성에 따라 다릅니다.`,
      sections: [
        { title: '제공 기능', body: '게임 목록을 탐색하고 이름, 플랫폼, 장르 또는 시리즈로 검색할 수 있습니다. 게임 상세 페이지를 열고 이용 가능한 게임을 브라우저에서 시작하세요.' },
        { title: '게임 검색과 탐색', body: 'GBA, NES, SNES, PS1, N64, Sega Genesis 및 아케이드 게임 등 클래식 게임을 찾는 다양한 검색 요구에 맞춰 목록을 구성합니다.' },
        { title: '브라우저 플레이', body: '지원되는 게임은 별도 PC 애플리케이션 없이 게임 페이지에서 실행하도록 설계되었습니다. 이용 가능 여부, 성능 및 조작은 게임, 브라우저, 기기와 네트워크에 따라 달라질 수 있습니다.' },
        { title: '콘텐츠와 이용 가능 여부', body: '게임 정보, 미디어와 플레이 가능 여부는 변경될 수 있습니다. 콘텐츠가 이용 불가하거나 부정확하거나 검토가 필요한 경우 제공된 연락처로 운영자에게 문의하세요.' },
      ],
    },
    'zh-CN': {
      eyebrow: '关于',
      title: `关于 ${siteName}｜浏览器复古游戏网站与平台说明`,
      description: `了解 ${siteName}，一个支持 Arcade、Famicom、Game Boy、GBA、Nintendo DS、Nintendo 64、PlayStation 1、Sega Genesis 等平台的浏览器复古游戏网站。页面说明如何搜索游戏、查看按键与设备兼容性，并从详情页启动支持的浏览器版本。`,
      keywords:
        '经典游戏在线玩, 复古游戏在线玩, 街机游戏在线玩, GBA 在线游戏, NES 在线游戏, SNES 在线游戏, PS1 在线游戏, N64 在线游戏, 浏览器游戏, 免下载游戏',
      intro: `${siteName} 面向想要快速浏览、搜索并在浏览器里游玩经典游戏的玩家。网站重点是快速发现游戏、清晰展示游戏信息，并在可用时直接进入可游玩版本。`,
      platformTitle: '支持的游戏平台',
      platformBody:
        `游戏库面向正在搜索经典和复古游戏的玩家，覆盖 {platforms} 等平台。具体覆盖范围取决于可用游戏数据和浏览器兼容性。`,
      sections: [
        {
          title: '网站提供什么',
          body:
            '本网站提供一种基于浏览器的方式来发现并在线游玩经典游戏。访客可以浏览游戏库，按标题、平台、类型或系列搜索，打开游戏详情页，并直接从浏览器启动可玩的游戏。',
        },
        {
          title: '游戏搜索与发现',
          body:
            '目录围绕常见搜索需求组织，例如 GBA 在线游戏、浏览器 NES 游戏、SNES 经典作品、PS1 在线游戏、N64 游戏、Sega Genesis 游戏、街机游戏和免下载复古游戏。',
        },
        {
          title: '浏览器游玩',
          body:
            '支持的游戏设计为从游戏页面直接启动，不需要单独安装桌面应用。可用性、性能和控制体验可能因游戏、浏览器、设备和网络情况而不同。',
        },
        {
          title: '内容与可用性',
          body:
            '游戏信息、媒体和可玩状态可能随时间变化。如果内容不可用、不准确或需要审核，用户可以通过公开联系方式联系网站运营者。',
        },
      ],
    },
    en: {
      eyebrow: 'About',
      title: `About ${siteName} | Browser Retro Games and Supported Platforms`,
      description: `Learn about ${siteName}, a browser-based classic games website for Arcade, Famicom, Game Boy, Game Boy Advance, Nintendo DS, Nintendo 64, PlayStation 1, Sega Genesis and other supported platforms online.`,
      keywords:
        'classic games online, retro games online, arcade games online, Famicom games online, Game Boy games online, Game Boy Advance games online, Nintendo DS games online, Nintendo 64 games online, PlayStation 1 games online, Sega Genesis games, browser games, no download games',
      intro: `${siteName} is built for visitors who want a simple way to browse, search, and play classic games in the browser. The focus is fast discovery across supported platforms, clear game information, and direct access to playable titles when available.`,
      platformTitle: 'Supported game platforms',
      platformBody:
        `The catalog is designed for players searching for classic and retro games from platforms such as {platforms}. Platform coverage depends on available game data and browser compatibility.`,
      sections: [
        {
          title: 'What this site offers',
          body:
            'This website provides a browser-based way to discover and play classic games online. Visitors can browse a game library, search by title, platform, genre, or series, open game detail pages, and start playable games directly from the browser.',
        },
        {
          title: 'Game search and discovery',
          body:
            'The catalog is organized for common search intent such as play GBA games online, NES games in browser, SNES classics, PS1 games online, N64 games, Sega Genesis titles, arcade games, and no-download retro games.',
        },
        {
          title: 'Browser play',
          body:
            'Supported games are designed to launch from the game page without requiring a separate desktop application. Availability, performance, and controls may vary by game, browser, device, and network conditions.',
        },
        {
          title: 'Content and availability',
          body:
            'Game information, media, and playable availability may change over time. If content is unavailable, inaccurate, or should be reviewed, users can contact the site operator through the published contact channel.',
        },
      ],
    },
    ja: {
      eyebrow: '概要',
      title: `${siteName} について｜ブラウザー対応レトロゲームと遊び方`,
      description: `${siteName} は Arcade、Famicom、Game Boy、GBA、Nintendo DS、Nintendo 64、PlayStation 1、Sega Genesis などに対応するブラウザーベースのレトロゲームサイトです。ゲーム検索、操作方法、端末の互換性、セーブ方法も確認できます。`,
      keywords:
        'クラシックゲーム オンライン, レトロゲーム オンライン, アーケードゲーム, GBA ゲーム, NES ゲーム, SNES ゲーム, PS1 ゲーム, N64 ゲーム, ブラウザーゲーム, ダウンロード不要',
      intro: `${siteName} は、クラシックゲームをブラウザーで簡単に探して遊びたい訪問者向けに作られています。対応プラットフォームをすばやく見つけられること、分かりやすいゲーム情報、利用可能なタイトルへの直接アクセスを重視しています。`,
      platformTitle: '対応ゲームプラットフォーム',
      platformBody:
        `このカタログは、{platforms} などのクラシックゲームやレトロゲームを探すプレイヤー向けに構成されています。対応範囲は利用可能なゲームデータとブラウザー互換性によって異なります。`,
      sections: [
        {
          title: 'このサイトでできること',
          body:
            '本サイトでは、ブラウザー上でクラシックゲームを見つけてオンラインで遊べます。ゲームライブラリの閲覧、タイトル、プラットフォーム、ジャンル、シリーズによる検索、詳細ページからの直接プレイが可能です。',
        },
        {
          title: 'ゲーム検索と発見',
          body:
            'カタログは、GBA オンラインゲーム、ブラウザーで遊べる NES、SNES 名作、PS1 オンラインゲーム、N64、Sega Genesis、アーケードゲーム、ダウンロード不要のレトロゲームなどの検索意図に合わせて整理されています。',
        },
        {
          title: 'ブラウザーでプレイ',
          body:
            '対応ゲームは、別のデスクトップアプリを必要とせず、ゲームページから起動できるよう設計されています。利用可否、性能、操作性はゲーム、ブラウザー、端末、ネットワーク状況によって異なる場合があります。',
        },
        {
          title: 'コンテンツと提供状況',
          body:
            'ゲーム情報、メディア、プレイ可能状況は時間とともに変わる場合があります。コンテンツが利用できない、不正確、または確認が必要な場合は、公開されている連絡先から運営者へお問い合わせください。',
        },
      ],
    },
  }
}

function getProviderCopy(locale: Locale) {
  const copies: Record<Locale, { title: string; body: string }> = {
    en: {
      title: 'How POKOPIE and GGEMU work together',
      body: 'POKOPIE creates the discovery experience, editorial guides, compatibility notes, controls help, and curated links on this site. When a supported game starts, its browser player and game availability are provided by GGEMU. Player availability, controls, saves, and device support can change independently of POKOPIE content.',
    },
    'zh-CN': {
      title: 'POKOPIE 与 GGEMU 如何协作',
      body: 'POKOPIE 负责本站的游戏发现体验、编辑指南、兼容性说明、操作帮助和精选链接。支持的游戏启动后，浏览器播放器及游戏可用状态由 GGEMU 提供。播放器可用性、操作、存档和设备支持可能独立于 POKOPIE 内容发生变化。',
    },
    'zh-TW': {
      title: 'POKOPIE 與 GGEMU 如何協作',
      body: 'POKOPIE 負責本站的遊戲探索體驗、編輯指南、相容性說明、操作協助和精選連結。支援的遊戲啟動後，瀏覽器播放器及遊戲可用狀態由 GGEMU 提供。播放器可用性、操作、存檔和裝置支援可能獨立於 POKOPIE 內容發生變化。',
    },
    ja: {
      title: 'POKOPIE と GGEMU の役割',
      body: 'POKOPIE はゲームの発見、編集ガイド、互換性情報、操作案内、厳選リンクを提供します。対応ゲームのブラウザープレイヤーと提供状況は GGEMU が提供します。プレイヤーの提供状況、操作、セーブ、端末対応は POKOPIE のコンテンツとは別に変更される場合があります。',
    },
    ko: {
      title: 'POKOPIE와 GGEMU의 역할',
      body: 'POKOPIE는 게임 탐색, 편집 가이드, 호환성 정보, 조작 도움말과 선별 링크를 제공합니다. 지원 게임의 브라우저 플레이어와 이용 가능 여부는 GGEMU에서 제공합니다. 플레이어 이용 가능 여부, 조작, 저장 및 기기 지원은 POKOPIE 콘텐츠와 별도로 변경될 수 있습니다.',
    },
    es: {
      title: 'Cómo colaboran POKOPIE y GGEMU',
      body: 'POKOPIE crea la experiencia de descubrimiento, las guías editoriales, las notas de compatibilidad, la ayuda de controles y los enlaces seleccionados. GGEMU proporciona el reproductor del navegador y la disponibilidad de los juegos compatibles. Los controles, guardados y dispositivos admitidos pueden cambiar de forma independiente.',
    },
    pt: {
      title: 'Como POKOPIE e GGEMU trabalham juntos',
      body: 'O POKOPIE cria a experiência de descoberta, os guias editoriais, as notas de compatibilidade, a ajuda de controles e os links selecionados. O GGEMU fornece o jogador no navegador e a disponibilidade dos jogos compatíveis. Controles, salvamentos e suporte a dispositivos podem mudar de forma independente.',
    },
    fr: {
      title: 'Comment POKOPIE et GGEMU travaillent ensemble',
      body: 'POKOPIE crée l’expérience de découverte, les guides éditoriaux, les notes de compatibilité, l’aide sur les commandes et les liens sélectionnés. GGEMU fournit le lecteur dans le navigateur et la disponibilité des jeux compatibles. Les commandes, sauvegardes et appareils pris en charge peuvent évoluer indépendamment.',
    },
    de: {
      title: 'Wie POKOPIE und GGEMU zusammenarbeiten',
      body: 'POKOPIE erstellt die Spielsuche, redaktionelle Anleitungen, Kompatibilitätshinweise, Steuerungshilfen und kuratierte Links. GGEMU stellt den Browser-Spieler und die Verfügbarkeit unterstützter Spiele bereit. Steuerung, Spielstände und Geräteunterstützung können sich unabhängig ändern.',
    },
    it: {
      title: 'Come collaborano POKOPIE e GGEMU',
      body: 'POKOPIE crea l’esperienza di scoperta, le guide editoriali, le note di compatibilità, l’aiuto sui comandi e i link selezionati. GGEMU fornisce il player nel browser e la disponibilità dei giochi supportati. Comandi, salvataggi e dispositivi supportati possono cambiare indipendentemente.',
    },
  }

  return copies[locale]
}

const platformSearchTerms = supportedPlatforms.join(', ')

/**
 * The legal pages carry the copy of every locale. The server owns the copy so
 * the browser bundle never ships the languages a visitor does not read.
 */
export function getPrivacyPolicyCopy(locale: Locale): LegalCopy {
  return privacyCopies[locale === 'fr' || locale === 'de' || locale === 'it' ? 'en' : locale]
}

export function getTermsCopy(locale: Locale): LegalCopy {
  return termsCopies[locale === 'fr' || locale === 'de' || locale === 'it' ? 'en' : locale]
}

export function getRemovalCopy(locale: Locale): RemovalCopy {
  return removalCopies[locale === 'fr' || locale === 'de' || locale === 'it' ? 'en' : locale]
}

export function getAboutCopy(locale: Locale): AboutPageCopy {
  const copy = getAboutCopies(siteConfig.SITE_NAME)[locale]

  return {
    ...copy,
    platformBody: formatCopy(copy.platformBody, { platforms: platformSearchTerms }),
    provider: getProviderCopy(locale),
  }
}
