// 全ページ共通のヘッダー・メニュー・フッター（2026-12-27 デザイン変更）
// ブログは tools/blog/build.mjs がここを読む。ほかのページは tools/site/apply-parts.mjs で入れ替える。
// リンクを変えるときはここを直し、次の2つを実行する：
//   node tools/site/apply-parts.mjs && node tools/blog/build.mjs
export const IG = 'https://www.instagram.com/tk_creative_5572/';
export const YT = 'https://www.youtube.com/@Bali_no_sora';

export function nav(prefix = '', { cta = 'contact.html', ctaLabel = '相談する', contact = 'contact.html', current = '' } = {}) {
  const link = (href, label) => `<li><a href="${prefix}${href}"${href === current ? ' aria-current="page"' : ''}>${label}</a></li>`;
  return `<header class="head" id="tk-nav">
  <a class="head__logo" href="${prefix}preview.html" aria-label="TK-creative トップページ"><img src="${prefix}tk-creative-logo-white.png" alt="TK-creative" width="240" height="193"></a>
  <div class="head__r">
    <a class="btn btn--sun head__cta" href="${/^(#|mailto:)/.test(cta) ? cta : prefix + cta}">${ctaLabel}</a>
    <button class="btn head__menu" type="button" aria-expanded="false" aria-controls="site-menu">メニュー</button>
  </div>
</header>
<div class="menu" id="site-menu" role="dialog" aria-modal="true" aria-label="メニュー" data-lenis-prevent hidden>
  <button class="btn menu__close" type="button">閉じる</button>
  <nav class="menu__in" aria-label="メインメニュー">
    <ul class="menu__main">
      ${[link('preview.html', 'トップ'), link('drone-filming.html', '空撮・サーフィン撮影'), link('surf-school-drone.html', 'サーフスクール'), link('web-subscription.html', 'ホームページ制作'), link('pricing.html', '料金'), link('blog/', 'ブログ'), link(contact, 'お問い合わせ')].join('\n      ')}
    </ul>
    <ul class="menu__sub">
      <li><a href="https://oneposts.club" target="_blank" rel="noopener">ONEPOST・おまかせプラン</a></li>
      <li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li>
      <li><a href="${YT}" target="_blank" rel="noopener">YouTube</a></li>
      <li><a href="mailto:contact@tk-creative.org">contact@tk-creative.org</a></li>
    </ul>
  </nav>
</div>`;
}

export function foot(prefix = '', { contact = 'contact.html' } = {}) {
  return `<footer class="foot" id="tk-footer">
  <nav class="foot__nav" aria-label="フッター"><a href="${prefix}preview.html">トップ</a><a href="${prefix}drone-filming.html">撮影</a><a href="${prefix}web-subscription.html">ホームページ制作</a><a href="${prefix}pricing.html">料金</a><a href="${prefix}blog/">ブログ</a><a href="${prefix}${contact}">お問い合わせ</a><a href="${prefix}web-terms.html">利用規約</a><a href="${prefix}tokushoho.html">特定商取引法に基づく表記</a></nav>
  <p class="foot__sns"><a href="${IG}" target="_blank" rel="noopener">Instagram</a><a href="${YT}" target="_blank" rel="noopener">YouTube</a></p>
  <p class="foot__copy">&copy; 2026 TK-creative. All rights reserved.</p>
</footer>`;
}
