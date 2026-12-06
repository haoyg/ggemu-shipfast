import { createFileRoute, redirect } from '@tanstack/react-router'

import { SiteLayout } from '#/components/site-layout'
import type { Locale } from '#/lib/ggemu'
import { normalizeLocale } from '#/lib/i18n'
import { getLocalizedSeoLinks, getSeoOrigin } from '#/lib/seo'
import { buildSeoMeta } from '#/lib/seo-meta'

type LegalCopy = {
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

export const Route = createFileRoute('/$locale/privacy-policy')({
  beforeLoad: ({ params }) => {
    if (params.locale === 'fr' || params.locale === 'de' || params.locale === 'it') throw redirect({ href: '/en/privacy-policy', statusCode: 302 })
  },
  loader: () => getSeoOrigin(),
  head: ({ loaderData, params }) => {
    const locale = normalizeLocale(params.locale)
    const copy = privacyCopies[locale === 'fr' || locale === 'de' || locale === 'it' ? 'en' : locale]

    return {
      links: loaderData
        ? getLocalizedSeoLinks({
            locale,
            origin: loaderData,
            path: '/privacy-policy',
          })
        : undefined,
      meta: buildSeoMeta({
        title: copy.title,
        description: copy.description,
        locale,
      }),
    }
  },
  component: PrivacyPolicyPage,
})

function PrivacyPolicyPage() {
  const { locale } = Route.useParams()
  const lang = normalizeLocale(locale)
  const copy = privacyCopies[lang === 'fr' || lang === 'de' || lang === 'it' ? 'en' : lang]

  return (
    <SiteLayout locale={lang}>
      <LegalPage copy={copy} />
    </SiteLayout>
  )
}

function LegalPage({ copy }: { copy: LegalCopy }) {
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-wide text-primary">
        {copy.eyebrow}
      </p>
      <h1 className="mt-3 text-4xl font-semibold leading-tight">{copy.title}</h1>
      <p className="mt-5 text-base leading-7 text-base-content/70">{copy.intro}</p>

      <div className="mt-10 space-y-6">
        {copy.sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-xl font-semibold">{section.title}</h2>
            <p className="mt-3 leading-7 text-base-content/70">
              {section.body}
            </p>
            {section.links ? (
              <ul className="mt-3 space-y-2 text-sm">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <a
                      className="link link-primary"
                      href={link.href}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </div>
    </article>
  )
}
