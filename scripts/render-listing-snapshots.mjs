import {readFileSync, writeFileSync} from 'node:fs'
const read = path => readFileSync(path,'utf8')
function snapshots(stats, feed, sitemap) {
  const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
  const deals = stats.recent_deals.filter(d => d.name && d.date && d.area_m2 > 0 && d.amount_eok > 0).slice(0,3)
  const notices = feed.items.filter(n => n.indexable !== false && n.title && n.published_at && /^\/public-housing\/notices\/[\w-]+\/$/.test(n.route) && sitemap.includes('<loc>https://rent-check.kr'+n.route+'</loc>'))
    .sort((a,b) => b.published_at.localeCompare(a.published_at)).slice(0,6)
  if (!deals.length || !stats.data_until || !notices.length) throw Error('Missing listing snapshot data')
  return {
    'tools/apartment/index.html': '<section data-snapshot style="line-height:1.8"><h2>강서구 아파트 매매 사례</h2><p>'+esc(stats.data_until)+' 기준 · 계약일 순</p>'+
      deals.map(d => '<p>'+[d.date,d.dong,d.name,d.area_m2+'㎡',d.amount_eok+'억원'].map(esc).join(' · ')+'</p>').join('')+'</section>',
    'public-housing/index.html': '<section data-snapshot><h2>최근 임대주택 공고</h2><p>공고일 순입니다. 접수 일정은 각 공고에서 확인하세요.</p><div class="housing-latest">'+
      notices.map(n => '<a class="housing-card" href="'+n.route+'"><small>'+esc(n.published_at)+'</small><strong>'+esc(n.title)+'</strong></a>').join('')+'</div></section>'
  }
}
const pages = snapshots(JSON.parse(read('data/home_stats.json')), JSON.parse(read('public-housing/current.json')), read('public-housing/sitemap.xml'))
for (const [path,content] of Object.entries(pages)) {
  const html = read(path)
  const marker = /<!-- listing:start -->[\s\S]*?<!-- listing:end -->/
  if (!marker.test(html)) throw Error('Missing listing markers in '+path)
  writeFileSync(path,html.replace(marker,()=> '<!-- listing:start -->'+content+'<!-- listing:end -->'))
}

import {execFileSync} from 'node:child_process'
execFileSync('python3',['scripts/housing_discovery.py'],{stdio:'inherit'})
