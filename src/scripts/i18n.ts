type Language = 'en' | 'es' | 'fr' | 'de' | 'ja' | 'zh';

type TranslationKey =
  | 'Keyboard'
  | 'Modes'
  | 'Diagnostics'
  | 'Know about tests'
  | 'FAQ'
  | 'Local browser diagnostics'
  | 'Real-time keyboard diagnostics for rollover, ghosting, stuck keys, chatter, latency, and layout detection — built for focused desktop testing, clear reporting, and mechanical keyboard lovers.'
  | 'Begin keyboard test'
  | 'View test modes'
  | 'Status'
  | 'Keyboard health'
  | 'Healthy'
  | 'Keys pressed'
  | 'Potential issues'
  | 'Max rollover'
  | 'Typing cadence'
  | 'Test modes'
  | 'Focused diagnostics for real hardware.'
  | 'Rollover / NKRO'
  | 'Track simultaneous presses and surface the maximum valid rollover for your keyboard.'
  | 'Latency'
  | 'Measure press-to-response timing and spot inconsistent key behavior.'
  | 'Stuck Keys'
  | 'Flag keys that stick or chatter after release and show a clearer diagnostics summary.'
  | 'Ghosting'
  | 'Test multi-key combinations to reveal blocked or ignored keys under load.'
  | 'Session summary'
  | 'Results screen built for proof and repair.'
  | 'The session summary records how many keys were pressed, which keys stuck or repeated, the highest simultaneous rollover reached, the average input latency, and how much of the keyboard layout was covered. You can copy the breakdown or export it as JSON for a clean handoff to a buyer, repair shop, or technician.'
  | 'Know about tests'
  | 'Every diagnostic this keyboard checker runs.'
  | 'This keyboard tester is designed to mirror the most common real-world checks people use when evaluating a board: key registration, simultaneous key handling, stuck keys, latency, ghosting, and layout coverage.'
  | 'FAQ'
  | 'Concise answers, no clutter.'
  | 'All key data stays in your browser — nothing is sent to a server.'
  | 'Explore more tools'
  | 'Keyboard test'
  | 'Layout'
  | 'Reset'
  | 'Pause'
  | 'Live diagnostics'
  | 'Real-time keyboard state'
  | 'Stuck keys'
  | 'N-key rollover'
  | 'Input latency'
  | 'Currently held'
  | 'None'
  | 'Last key'
  | 'Session duration'
  | 'Idle'
  | 'Pressed'
  | 'Confirmed'
  | 'Stuck / chatter'
  | 'Run a few keys to generate a report.'
  | 'Copy summary'
  | 'Export JSON'
  | 'JSON report downloaded.'
  | 'Summary copied to clipboard.'
  | 'Clipboard unavailable. Use Export JSON instead.'
  | 'Resume'
  | 'ANSI / Full Size'
  | 'TKL / 87-key'
  | 'Mac';

const translations: Record<Language, Partial<Record<TranslationKey, string>>> = {
  en: {},
  es: {
    Keyboard: 'Teclado', Modes: 'Modos', Diagnostics: 'Diagnóstico', 'Know about tests': 'Conoce las pruebas', FAQ: 'Preguntas frecuentes',
    'Local browser diagnostics': 'Diagnóstico local del navegador',
    'Real-time keyboard diagnostics for rollover, ghosting, stuck keys, chatter, latency, and layout detection — built for focused desktop testing, clear reporting, and mechanical keyboard lovers.': 'Diagnóstico de teclado en tiempo real para rollover, ghosting, teclas atascadas, rebote, latencia y detección de distribución, creado para pruebas de escritorio precisas, informes claros y amantes de los teclados mecánicos.',
    'Begin keyboard test': 'Comenzar prueba del teclado', 'View test modes': 'Ver modos de prueba', Status: 'Estado', 'Keyboard health': 'Estado del teclado', Healthy: 'Correcto',
    'Keys pressed': 'Teclas pulsadas', 'Potential issues': 'Posibles problemas', 'Max rollover': 'Rollover máximo', 'Typing cadence': 'Ritmo de escritura',
    'Test modes': 'Modos de prueba', 'Focused diagnostics for real hardware.': 'Diagnóstico preciso para hardware real.', 'Rollover / NKRO': 'Rollover / NKRO',
    'Track simultaneous presses and surface the maximum valid rollover for your keyboard.': 'Registra pulsaciones simultáneas y muestra el rollover máximo válido del teclado.',
    Latency: 'Latencia', 'Measure press-to-response timing and spot inconsistent key behavior.': 'Mide el tiempo entre pulsación y respuesta para detectar comportamientos irregulares.',
    'Stuck Keys': 'Teclas atascadas', 'Flag keys that stick or chatter after release and show a clearer diagnostics summary.': 'Marca teclas que se atascan o repiten después de soltarlas y muestra un resumen de diagnóstico más claro.',
    Ghosting: 'Ghosting', 'Test multi-key combinations to reveal blocked or ignored keys under load.': 'Prueba combinaciones de teclas para descubrir entradas bloqueadas o ignoradas bajo carga.',
    'Session summary': 'Resumen de sesión', 'Results screen built for proof and repair.': 'Resultados diseñados para comprobar y reparar.',
    'Know about tests': 'Conoce las pruebas', 'Every diagnostic this keyboard checker runs.': 'Todos los diagnósticos que ejecuta este comprobador.',
    FAQ: 'Preguntas frecuentes', 'Concise answers, no clutter.': 'Respuestas claras, sin ruido.', 'Explore more tools': 'Explorar más herramientas',
    'All key data stays in your browser — nothing is sent to a server.': 'Todos los datos de las teclas permanecen en tu navegador; no se envía nada a un servidor.',
    'Keyboard test': 'Prueba del teclado', Layout: 'Distribución', Reset: 'Restablecer', Pause: 'Pausar', 'Live diagnostics': 'Diagnóstico en vivo',
    'Real-time keyboard state': 'Estado del teclado en tiempo real', 'Stuck keys': 'Teclas atascadas', 'N-key rollover': 'Rollover de N teclas',
    'Input latency': 'Latencia de entrada', 'Currently held': 'Actualmente pulsadas', None: 'Ninguna', 'Last key': 'Última tecla', 'Session duration': 'Duración de sesión',
    Idle: 'Inactiva', Pressed: 'Pulsada', Confirmed: 'Confirmada', 'Stuck / chatter': 'Atascada / rebote',
    'Run a few keys to generate a report.': 'Pulsa algunas teclas para generar un informe.', 'Copy summary': 'Copiar resumen', 'Export JSON': 'Exportar JSON',
    'JSON report downloaded.': 'Informe JSON descargado.', 'Summary copied to clipboard.': 'Resumen copiado al portapapeles.', 'Clipboard unavailable. Use Export JSON instead.': 'Portapapeles no disponible. Usa Exportar JSON.',
    Resume: 'Reanudar', 'ANSI / Full Size': 'ANSI / tamaño completo', 'TKL / 87-key': 'TKL / 87 teclas', Mac: 'Mac',
  },
  fr: {
    Keyboard: 'Clavier', Modes: 'Modes', Diagnostics: 'Diagnostics', 'Know about tests': 'À propos des tests', FAQ: 'FAQ',
    'Local browser diagnostics': 'Diagnostics locaux du navigateur',
    'Begin keyboard test': 'Commencer le test du clavier', 'View test modes': 'Voir les modes de test', Status: 'État', 'Keyboard health': 'État du clavier', Healthy: 'Sain',
    'Keys pressed': 'Touches pressées', 'Potential issues': 'Problèmes potentiels', 'Max rollover': 'Rollover maximal', 'Typing cadence': 'Cadence de frappe',
    'Test modes': 'Modes de test', 'Focused diagnostics for real hardware.': 'Des diagnostics ciblés pour le matériel réel.', 'Rollover / NKRO': 'Rollover / NKRO',
    Latency: 'Latence', 'Stuck Keys': 'Touches bloquées', Ghosting: 'Ghosting', 'Session summary': 'Résumé de session', 'Results screen built for proof and repair.': 'Un écran de résultats conçu pour vérifier et réparer.',
    'Every diagnostic this keyboard checker runs.': 'Tous les diagnostics exécutés par ce testeur de clavier.', 'Concise answers, no clutter.': 'Des réponses claires, sans superflu.',
    'Explore more tools': 'Découvrir plus d’outils', 'All key data stays in your browser — nothing is sent to a server.': 'Toutes les données restent dans votre navigateur : rien n’est envoyé à un serveur.',
    'Keyboard test': 'Test du clavier', Layout: 'Disposition', Reset: 'Réinitialiser', Pause: 'Pause', 'Live diagnostics': 'Diagnostics en direct', 'Real-time keyboard state': 'État du clavier en temps réel',
    'Stuck keys': 'Touches bloquées', 'N-key rollover': 'Rollover N touches', 'Input latency': 'Latence d’entrée', 'Currently held': 'Maintenues actuellement',
    None: 'Aucune', 'Last key': 'Dernière touche', 'Session duration': 'Durée de session', Idle: 'Inactive', Pressed: 'Pressée', Confirmed: 'Confirmée', 'Stuck / chatter': 'Bloquée / rebond',
    'Run a few keys to generate a report.': 'Appuyez sur quelques touches pour générer un rapport.', 'Copy summary': 'Copier le résumé', 'Export JSON': 'Exporter JSON',
    'JSON report downloaded.': 'Rapport JSON téléchargé.', 'Summary copied to clipboard.': 'Résumé copié dans le presse-papiers.', 'Clipboard unavailable. Use Export JSON instead.': 'Presse-papiers indisponible. Utilisez Exporter JSON.',
    Resume: 'Reprendre', 'ANSI / Full Size': 'ANSI / taille complète', 'TKL / 87-key': 'TKL / 87 touches', Mac: 'Mac',
  },
  de: {
    Keyboard: 'Tastatur', Modes: 'Modi', Diagnostics: 'Diagnose', 'Know about tests': 'Über die Tests', FAQ: 'FAQ',
    'Local browser diagnostics': 'Lokale Browser-Diagnose', 'Begin keyboard test': 'Tastaturtest starten', 'View test modes': 'Testmodi anzeigen',
    Status: 'Status', 'Keyboard health': 'Tastaturzustand', Healthy: 'Gesund', 'Keys pressed': 'Gedrückte Tasten', 'Potential issues': 'Mögliche Probleme',
    'Max rollover': 'Maximales Rollover', 'Typing cadence': 'Tipp-Rhythmus', 'Test modes': 'Testmodi', 'Focused diagnostics for real hardware.': 'Gezielte Diagnose echter Hardware.',
    'Rollover / NKRO': 'Rollover / NKRO', Latency: 'Latenz', 'Stuck Keys': 'Hängende Tasten', Ghosting: 'Ghosting', 'Session summary': 'Sitzungsübersicht',
    'Results screen built for proof and repair.': 'Ergebnisse für Prüfung und Reparatur.', 'Every diagnostic this keyboard checker runs.': 'Alle Diagnosen dieses Tastaturtesters.',
    'Concise answers, no clutter.': 'Klare Antworten ohne Ballast.', 'Explore more tools': 'Weitere Werkzeuge', 'All key data stays in your browser — nothing is sent to a server.': 'Alle Tastendaten bleiben im Browser – nichts wird an einen Server gesendet.',
    'Keyboard test': 'Tastaturtest', Layout: 'Layout', Reset: 'Zurücksetzen', Pause: 'Pause', 'Live diagnostics': 'Live-Diagnose', 'Real-time keyboard state': 'Tastaturstatus in Echtzeit',
    'Stuck keys': 'Hängende Tasten', 'N-key rollover': 'N-Key-Rollover', 'Input latency': 'Eingabelatenz', 'Currently held': 'Aktuell gehalten', None: 'Keine',
    'Last key': 'Letzte Taste', 'Session duration': 'Sitzungsdauer', Idle: 'Inaktiv', Pressed: 'Gedrückt', Confirmed: 'Bestätigt', 'Stuck / chatter': 'Hängend / Prellen',
    'Run a few keys to generate a report.': 'Drücke einige Tasten, um einen Bericht zu erstellen.', 'Copy summary': 'Zusammenfassung kopieren', 'Export JSON': 'JSON exportieren',
    'JSON report downloaded.': 'JSON-Bericht heruntergeladen.', 'Summary copied to clipboard.': 'Zusammenfassung kopiert.', 'Clipboard unavailable. Use Export JSON instead.': 'Zwischenablage nicht verfügbar. Nutze JSON exportieren.',
    Resume: 'Fortsetzen', 'ANSI / Full Size': 'ANSI / volle Größe', 'TKL / 87-key': 'TKL / 87 Tasten', Mac: 'Mac',
  },
  ja: {
    Keyboard: 'キーボード', Modes: 'モード', Diagnostics: '診断', 'Know about tests': 'テストについて', FAQ: 'よくある質問',
    'Local browser diagnostics': 'ブラウザー内ローカル診断', 'Begin keyboard test': 'キーボードテストを開始', 'View test modes': 'テストモードを見る',
    Status: '状態', 'Keyboard health': 'キーボードの状態', Healthy: '正常', 'Keys pressed': '押したキー', 'Potential issues': '潜在的な問題',
    'Max rollover': '最大ロールオーバー', 'Typing cadence': '入力ペース', 'Test modes': 'テストモード', 'Focused diagnostics for real hardware.': '実機に集中した診断。',
    'Rollover / NKRO': 'ロールオーバー / NKRO', Latency: '遅延', 'Stuck Keys': '固着キー', Ghosting: 'ゴースト', 'Session summary': 'セッション概要',
    'Results screen built for proof and repair.': '確認と修理のための結果画面。', 'Every diagnostic this keyboard checker runs.': 'このキーボードチェッカーが行うすべての診断。',
    'Concise answers, no clutter.': '簡潔で分かりやすい回答。', 'Explore more tools': 'その他のツール', 'All key data stays in your browser — nothing is sent to a server.': 'キーのデータはすべてブラウザー内で処理され、サーバーには送信されません。',
    'Keyboard test': 'キーボードテスト', Layout: 'レイアウト', Reset: 'リセット', Pause: '一時停止', 'Live diagnostics': 'ライブ診断', 'Real-time keyboard state': 'リアルタイムのキーボード状態',
    'Stuck keys': '固着キー', 'N-key rollover': 'Nキーロールオーバー', 'Input latency': '入力遅延', 'Currently held': '現在押しているキー', None: 'なし',
    'Last key': '最後のキー', 'Session duration': 'セッション時間', Idle: '待機', Pressed: '押下', Confirmed: '確認済み', 'Stuck / chatter': '固着 / チャタリング',
    'Run a few keys to generate a report.': 'いくつかのキーを押してレポートを作成してください。', 'Copy summary': '概要をコピー', 'Export JSON': 'JSONをエクスポート',
    'JSON report downloaded.': 'JSONレポートをダウンロードしました。', 'Summary copied to clipboard.': '概要をクリップボードにコピーしました。', 'Clipboard unavailable. Use Export JSON instead.': 'クリップボードを利用できません。JSONをエクスポートしてください。',
    Resume: '再開', 'ANSI / Full Size': 'ANSI / フルサイズ', 'TKL / 87-key': 'TKL / 87キー', Mac: 'Mac',
  },
  zh: {
    Keyboard: '键盘', Modes: '模式', Diagnostics: '诊断', 'Know about tests': '了解测试', FAQ: '常见问题',
    'Local browser diagnostics': '浏览器本地诊断', 'Begin keyboard test': '开始键盘测试', 'View test modes': '查看测试模式',
    Status: '状态', 'Keyboard health': '键盘健康度', Healthy: '正常', 'Keys pressed': '按键次数', 'Potential issues': '潜在问题',
    'Max rollover': '最大无冲', 'Typing cadence': '输入节奏', 'Test modes': '测试模式', 'Focused diagnostics for real hardware.': '专注于真实硬件的诊断。',
    'Rollover / NKRO': '无冲 / NKRO', Latency: '延迟', 'Stuck Keys': '按键卡住', Ghosting: '键位冲突', 'Session summary': '会话摘要',
    'Results screen built for proof and repair.': '为验证和维修打造的结果页面。', 'Every diagnostic this keyboard checker runs.': '键盘检测器执行的全部诊断。',
    'Concise answers, no clutter.': '简洁明了的答案。', 'Explore more tools': '探索更多工具', 'All key data stays in your browser — nothing is sent to a server.': '所有按键数据都保留在浏览器中，不会发送到服务器。',
    'Keyboard test': '键盘测试', Layout: '布局', Reset: '重置', Pause: '暂停', 'Live diagnostics': '实时诊断', 'Real-time keyboard state': '实时键盘状态',
    'Stuck keys': '卡住的按键', 'N-key rollover': 'N键无冲', 'Input latency': '输入延迟', 'Currently held': '当前按住', None: '无',
    'Last key': '最后按键', 'Session duration': '会话时长', Idle: '空闲', Pressed: '已按下', Confirmed: '已确认', 'Stuck / chatter': '卡住 / 连击',
    'Run a few keys to generate a report.': '按下几个键以生成报告。', 'Copy summary': '复制摘要', 'Export JSON': '导出 JSON',
    'JSON report downloaded.': 'JSON 报告已下载。', 'Summary copied to clipboard.': '摘要已复制到剪贴板。', 'Clipboard unavailable. Use Export JSON instead.': '剪贴板不可用，请改用导出 JSON。',
    Resume: '继续', 'ANSI / Full Size': 'ANSI / 全尺寸', 'TKL / 87-key': 'TKL / 87键', Mac: 'Mac',
  },
};

const reverseLookup = new Map<string, TranslationKey>();
const knownKeys = new Set<string>();
Object.values(translations).forEach((dictionary) => {
  Object.keys(dictionary).forEach((key) => knownKeys.add(key));
});
(['es', 'fr', 'de', 'ja', 'zh'] as Language[]).forEach((language) => {
  Object.entries(translations[language]).forEach(([key, value]) => reverseLookup.set(value, key as TranslationKey));
});

let currentLanguage: Language = 'en';
let translating = false;

function translateValue(value: string): string {
  const key = (knownKeys.has(value) ? value : reverseLookup.get(value)) as TranslationKey | undefined;
  return key ? translations[currentLanguage][key] || key : value;
}

function translateNode(root: ParentNode): void {
  if (translating) return;
  translating = true;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  let node: Node | null;
  while ((node = walker.nextNode())) {
    if (node.parentElement?.closest('script, style, svg')) continue;
    nodes.push(node as Text);
  }
  nodes.forEach((textNode) => {
    const original = textNode.textContent || '';
    const trimmed = original.trim();
    if (!trimmed) return;
    const translated = translateValue(trimmed);
    if (translated !== trimmed) {
      textNode.textContent = original.replace(trimmed, translated);
    }
  });
  document.querySelectorAll<HTMLElement>('[aria-label], [title]').forEach((element) => {
    ['aria-label', 'title'].forEach((attribute) => {
      const value = element.getAttribute(attribute);
      if (value) element.setAttribute(attribute, translateValue(value));
    });
  });
  translating = false;
}

export function initI18n(): void {
  const saved = localStorage.getItem('preferred-language') as Language | null;
  currentLanguage = saved && saved in translations ? saved : 'en';
  document.documentElement.lang = currentLanguage;
  translateNode(document.body);
  const observer = new MutationObserver((mutations) => {
    if (currentLanguage === 'en') return;
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) translateNode(node.parentNode || document.body);
        else if (node.nodeType === Node.ELEMENT_NODE) translateNode(node as Element);
      });
    });
  });
  observer.observe(document.body, { childList: true, characterData: true, subtree: true });
}

export function setLanguage(language: string): void {
  if (!(language in translations)) return;
  currentLanguage = language as Language;
  localStorage.setItem('preferred-language', currentLanguage);
  document.documentElement.lang = currentLanguage;
  translateNode(document.body);
}
