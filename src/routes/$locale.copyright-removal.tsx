import { createFileRoute, redirect } from '@tanstack/react-router'

import { SiteLayout } from '#/components/site-layout'
import type { Locale } from '#/lib/ggemu'
import { normalizeLocale } from '#/lib/i18n'
import { getLocalizedSeoLinks, getSeoOrigin } from '#/lib/seo'
import { buildSeoMeta } from '#/lib/seo-meta'
import { siteConfig } from '#/lib/site-config'

type RemovalCopy = {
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

export const Route = createFileRoute('/$locale/copyright-removal')({
  beforeLoad: ({ params }) => {
    if (params.locale === 'fr' || params.locale === 'de' || params.locale === 'it') throw redirect({ href: '/en/copyright-removal', statusCode: 302 })
  },
  loader: () => getSeoOrigin(),
  head: ({ loaderData, params }) => {
    const locale = normalizeLocale(params.locale)
    const copy = removalCopies[locale === 'fr' || locale === 'de' || locale === 'it' ? 'en' : locale]
    return {
      links: loaderData ? getLocalizedSeoLinks({ locale, origin: loaderData, path: '/copyright-removal' }) : undefined,
      meta: buildSeoMeta({
        title: copy.title,
        description: copy.description,
        locale,
      }),
    }
  },
  component: CopyrightRemovalPage,
})

function CopyrightRemovalPage() {
  const { locale } = Route.useParams()
  const lang = normalizeLocale(locale)
  const copy = removalCopies[lang === 'fr' || lang === 'de' || lang === 'it' ? 'en' : lang]
  const subject = encodeURIComponent('POKOPIE copyright review / removal notice')

  return (
    <SiteLayout locale={lang}>
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">{copy.eyebrow}</p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight">{copy.title}</h1>
        <p className="mt-5 text-base leading-7 text-base-content/70">{copy.intro}</p>

        <section className="mt-10">
          <h2 className="text-xl font-semibold">{copy.requirementsTitle}</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-base-content/70">
            {copy.requirements.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">{copy.processTitle}</h2>
          <p className="mt-3 leading-7 text-base-content/70">{copy.process}</p>
        </section>

        <a className="btn btn-primary mt-8" href={`mailto:${siteConfig.SITE_EMAIL}?subject=${subject}`}>
          {copy.contactLabel}
        </a>
      </article>
    </SiteLayout>
  )
}
