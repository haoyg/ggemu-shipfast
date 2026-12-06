export type PageErrorMessages = {
  retry: string
  browse: string
  title: string
  description: string
}

export type PageNotFoundMessages = {
  browse: string
  title: string
  description: string
}

export function getPageErrorMessages(locale: string): PageErrorMessages {
  if (locale === 'fr') return { retry: 'Réessayer', browse: 'Voir les jeux', title: 'Page temporairement indisponible', description: 'Vérifiez votre connexion ou réessayez plus tard.' }
  if (locale === 'de') return { retry: 'Erneut versuchen', browse: 'Spiele ansehen', title: 'Seite vorübergehend nicht verfügbar', description: 'Prüfe deine Verbindung oder versuche es später erneut.' }
  if (locale === 'es') return { retry: 'Reintentar', browse: 'Ver juegos', title: 'No se pudo cargar la página', description: 'La conexión o el servicio de juegos puede no estar disponible. Inténtalo de nuevo o elige otro juego.' }
  if (locale === 'pt') return { retry: 'Tentar novamente', browse: 'Ver jogos', title: 'Não foi possível carregar a página', description: 'A conexão ou o serviço de jogos pode estar indisponível. Tente novamente ou escolha outro jogo.' }
  if (locale === 'ko') {
    return { retry: '다시 시도', browse: '게임 둘러보기', title: '페이지를 불러올 수 없습니다', description: '연결 또는 게임 서비스를 일시적으로 사용할 수 없습니다. 다시 시도하거나 다른 게임을 선택하세요.' }
  }
  if (locale === 'zh-TW') {
    return { retry: '重試', browse: '瀏覽其他遊戲', title: '頁面暫時無法載入', description: '網路或遊戲服務可能暫時無法使用，請重試或選擇其他遊戲。' }
  }
  if (locale === 'en') {
    return {
      retry: 'Retry',
      browse: 'Browse games',
      title: 'This page could not be loaded',
      description: 'The connection or game service may be temporarily unavailable. Please retry or choose another game.',
    }
  }

  if (locale === 'ja') {
    return {
      retry: '再試行',
      browse: 'ゲームを探す',
      title: 'ページを読み込めませんでした',
      description: '接続またはゲームサービスが一時的に利用できない可能性があります。再試行するか、別のゲームを選んでください。',
    }
  }

  return {
    retry: '重试',
    browse: '浏览其他游戏',
    title: '页面暂时无法加载',
    description: '网络或游戏服务可能暂时不可用，请重试或选择其他游戏。',
  }
}

export function getPageNotFoundMessages(locale: string): PageNotFoundMessages {
  if (locale === 'fr') {
    return {
      browse: 'Retour à l’accueil',
      title: 'Page introuvable',
      description: 'Cette adresse ne correspond pas à une page POKOPIE. Revenez à l’accueil pour continuer à parcourir les jeux rétro.',
    }
  }
  if (locale === 'de') {
    return {
      browse: 'Zur Startseite',
      title: 'Seite nicht gefunden',
      description: 'Diese Adresse gehört zu keiner POKOPIE-Seite. Kehre zur Startseite zurück, um weitere Retro-Spiele zu entdecken.',
    }
  }
  if (locale === 'es') {
    return {
      browse: 'Volver al inicio',
      title: 'Página no encontrada',
      description: 'Esta dirección no corresponde a una página de POKOPIE. Vuelve al inicio para seguir explorando juegos retro.',
    }
  }
  if (locale === 'pt') {
    return {
      browse: 'Voltar ao início',
      title: 'Página não encontrada',
      description: 'Este endereço não corresponde a uma página do POKOPIE. Volte ao início para continuar explorando jogos retrô.',
    }
  }
  if (locale === 'ko') {
    return {
      browse: '홈으로 돌아가기',
      title: '페이지를 찾을 수 없습니다',
      description: '이 주소는 POKOPIE의 페이지가 아닙니다. 홈으로 돌아가서 레트로 게임을 계속 둘러보세요.',
    }
  }
  if (locale === 'zh-TW') {
    return {
      browse: '返回首頁',
      title: '找不到頁面',
      description: '這個地址不是 POKOPIE 的有效頁面，你可以返回首頁繼續瀏覽復古遊戲。',
    }
  }
  if (locale === 'en') {
    return {
      browse: 'Back to home',
      title: 'Page not found',
      description: 'This address is not a valid POKOPIE page. Return home to keep browsing retro games.',
    }
  }
  if (locale === 'ja') {
    return {
      browse: 'ホームに戻る',
      title: 'ページが見つかりません',
      description: 'このアドレスは POKOPIE のページではありません。ホームに戻ってレトロゲームを探しましょう。',
    }
  }

  return {
    browse: '返回首页',
    title: '页面不存在',
    description: '这个地址不是 POKOPIE 的有效页面，你可以返回首页继续浏览复古游戏。',
  }
}
